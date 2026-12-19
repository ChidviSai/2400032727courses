import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
dotenv.config({ path: resolve(dirname(fileURLToPath(import.meta.url)), '.env') });
import express from 'express';
import cors from 'cors';
import mysql from 'mysql2/promise';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json({ limit: '1mb' }));
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost', port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root', password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'course_platform', waitForConnections: true,
  connectionLimit: 10, decimalNumbers: true,
});
const tokenSecret = process.env.JWT_SECRET;
if (!tokenSecret) throw new Error('JWT_SECRET must be set in server/.env');

function auth(requiredRole) {
  return (req, res, next) => {
    try {
      const token = req.headers.authorization?.replace(/^Bearer\s+/i, '');
      const user = jwt.verify(token || '', tokenSecret);
      if (requiredRole && user.role !== requiredRole) return res.status(403).json({ error: 'Forbidden' });
      req.user = user; next();
    } catch { return res.status(401).json({ error: 'Authentication required' }); }
  };
}
function asCourse(row) {
  return { id: row.id, name: row.name, department: row.department_code, section: Number(row.section), start: String(row.start_time).slice(0,5), end: String(row.end_time).slice(0,5), credits: row.credits == null ? undefined : Number(row.credits), pair: row.pair_number == null ? undefined : Number(row.pair_number), labId: row.lab_course_id || undefined, lectureId: row.lecture_course_id || undefined, days: row.days || [], teachers: row.teachers || [] };
}
async function getCourses() {
  const [rows] = await pool.query(`SELECT c.*, GROUP_CONCAT(DISTINCT d.day_name ORDER BY FIELD(d.day_name,'Mon','Tue','Wed','Thu','Fri','Sat','Sun')) days, GROUP_CONCAT(DISTINCT ct.teacher_name ORDER BY ct.teacher_name SEPARATOR '\\n') teachers FROM courses c LEFT JOIN course_days d ON d.course_id=c.id LEFT JOIN course_teachers ct ON ct.course_id=c.id GROUP BY c.id ORDER BY c.department_code,c.section,c.id`);
  return rows.map(r => asCourse({ ...r, days: r.days ? r.days.split(',') : [], teachers: r.teachers ? r.teachers.split('\n') : [] }));
}
app.get('/api/health', async (_req,res) => { try { await pool.query('SELECT 1'); res.json({ status:'ok', database: process.env.DB_NAME || 'course_platform' }); } catch { res.status(503).json({ status:'database_unavailable' }); } });
app.post('/api/auth/login', async (req,res,next) => {
  try {
    const { id, password, role } = req.body || {};
    if (!id || !password || !['student','admin'].includes(role)) return res.status(400).json({ error:'ID, password, and role are required' });
    const [[user]] = await pool.execute('SELECT id,name,password,role FROM users WHERE id=? AND role=?', [String(id),role]);
    if (!user) return res.status(401).json({ error:'Invalid ID or password' });
    const isHash = /^\$2[aby]\$/.test(user.password);
    const valid = isHash ? await bcrypt.compare(password,user.password) : password === user.password;
    if (!valid) return res.status(401).json({ error:'Invalid ID or password' });
    if (!isHash) { const hash = await bcrypt.hash(password, 10); await pool.execute('UPDATE users SET password=? WHERE id=?',[hash,user.id]); }
    const safeUser = { id:user.id, name:user.name, role:user.role };
    res.json({ token: jwt.sign(safeUser,tokenSecret,{ expiresIn:'12h' }), user:safeUser });
  } catch(e) { next(e); }
});
app.get('/api/courses', async (_req,res,next) => { try { res.json(await getCourses()); } catch(e) { next(e); } });
app.post('/api/courses', auth('admin'), async (req,res,next) => { try { await saveCourse(req.body); res.status(201).json({ ok:true }); } catch(e) { next(e); } });
app.put('/api/courses/:id', auth('admin'), async (req,res,next) => { try { if (String(req.params.id)!==String(req.body.id)) return res.status(400).json({error:'Course ID cannot be changed'}); await saveCourse(req.body,true); res.json({ok:true}); } catch(e) { next(e); } });
async function saveCourse(c, update=false) {
  if (!c?.id || !c.name || !c.department || !c.section || !c.start || !c.end || !Array.isArray(c.days) || !c.days.length) { const e=new Error('Course ID, name, department, section, times, and at least one day are required'); e.status=400; throw e; }
  const conn=await pool.getConnection();
  try { await conn.beginTransaction();
    await conn.execute('INSERT IGNORE INTO departments(code) VALUES(?)',[c.department]);
    const values=[String(c.id),String(c.name).trim(),String(c.department),Number(c.section),c.start,c.end,c.credits || null,c.pair || null,c.labId || null,c.lectureId || null];
    if(update) await conn.execute('UPDATE courses SET name=?,department_code=?,section=?,start_time=?,end_time=?,credits=?,pair_number=?,lab_course_id=?,lecture_course_id=? WHERE id=?',[...values.slice(1),values[0]]);
    else await conn.execute('INSERT INTO courses(id,name,department_code,section,start_time,end_time,credits,pair_number,lab_course_id,lecture_course_id) VALUES(?,?,?,?,?,?,?,?,?,?)',values);
    await conn.execute('DELETE FROM course_days WHERE course_id=?',[c.id]); await conn.execute('DELETE FROM course_teachers WHERE course_id=?',[c.id]);
    for(const day of c.days) await conn.execute('INSERT INTO course_days(course_id,day_name) VALUES(?,?)',[c.id,day]);
    for(const teacher of (c.teachers||[]).filter(Boolean)) { await conn.execute('INSERT IGNORE INTO teachers(name) VALUES(?)',[teacher]); await conn.execute('INSERT INTO course_teachers(course_id,teacher_name) VALUES(?,?)',[c.id,teacher]); }
    await conn.commit();
  } catch(e) { await conn.rollback(); throw e; } finally { conn.release(); }
}
app.delete('/api/courses/:id', auth('admin'), async (req,res,next) => { try { await pool.execute('DELETE FROM courses WHERE id=? OR lecture_course_id=?',[req.params.id,req.params.id]); res.json({ok:true}); } catch(e) { next(e); } });
async function readRegistration(studentId) {
  const [[reg]] = await pool.execute('SELECT id,submitted FROM registrations WHERE student_id=?',[studentId]);
  if(!reg) return { courseIds:[], teachers:{}, submitted:false };
  const [rows] = await pool.execute('SELECT course_id,teacher_name FROM registration_courses WHERE registration_id=? ORDER BY course_id',[reg.id]);
  return { courseIds:rows.map(r=>r.course_id), teachers:Object.fromEntries(rows.filter(r=>r.teacher_name).map(r=>[r.course_id,r.teacher_name])), submitted:Boolean(reg.submitted) };
}
app.get('/api/registrations/me', auth(), async (req,res,next) => { try { res.json(await readRegistration(req.user.id)); } catch(e) { next(e); } });
app.put('/api/registrations/me', auth(), async (req,res,next) => {
  const { courseIds=[], teachers={}, submitted=false }=req.body||{};
  const studentId = req.user.role === 'student' ? req.user.id : req.body.studentId;
  if (!studentId || (req.user.role === 'admin' && !req.body.studentId)) return res.status(403).json({error:'Admin impersonation must specify a student ID'});
  if(!Array.isArray(courseIds) || courseIds.length>100) return res.status(400).json({error:'Invalid course list'});
  const conn=await pool.getConnection();
  try { await conn.beginTransaction();
    await conn.execute('INSERT INTO registrations(student_id,submitted) VALUES(?,?) ON DUPLICATE KEY UPDATE submitted=VALUES(submitted)',[studentId,Boolean(submitted)]);
    const [[reg]]=await conn.execute('SELECT id FROM registrations WHERE student_id=?',[studentId]);
    await conn.execute('DELETE FROM registration_courses WHERE registration_id=?',[reg.id]);
    for(const id of new Set(courseIds)) await conn.execute('INSERT INTO registration_courses(registration_id,course_id,teacher_name) VALUES(?,?,?)',[reg.id,String(id),teachers[String(id)]||null]);
    await conn.commit(); res.json(await readRegistration(studentId));
  } catch(e) { await conn.rollback(); next(e); } finally { conn.release(); }
});
app.get('/api/admin/registrations/:studentId', auth('admin'), async (req,res,next) => { try { res.json(await readRegistration(req.params.studentId)); } catch(e) { next(e); } });
app.get('/api/admin/registrations', auth('admin'), async (_req,res,next) => { try {
  const [rows]=await pool.query('SELECT r.student_id,r.submitted,rc.course_id,rc.teacher_name FROM registrations r LEFT JOIN registration_courses rc ON rc.registration_id=r.id ORDER BY r.student_id,rc.course_id');
  const out={}; for(const row of rows) { out[row.student_id] ||= {courseIds:[],teachers:{},submitted:Boolean(row.submitted)}; if(row.course_id) {out[row.student_id].courseIds.push(row.course_id); if(row.teacher_name) out[row.student_id].teachers[row.course_id]=row.teacher_name;} }
  res.json(out);
} catch(e) { next(e); } });
app.delete('/api/admin/registrations/:studentId', auth('admin'), async (req,res,next) => { try { await pool.execute('DELETE FROM registrations WHERE student_id=?',[req.params.studentId]); res.json({ok:true}); } catch(e) { next(e); } });
app.use((err,_req,res,_next)=>{ console.error(err); res.status(err.status || 500).json({error:err.status ? err.message : 'Server error'}); });
const port=Number(process.env.API_PORT||3001);
app.listen(port,()=>console.log(`Course API listening on http://localhost:${port}`));
