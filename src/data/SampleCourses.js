export const SAMPLE_COURSES = [
  // === SECTION 1 (Mon-Fri) ===
// Pair 1
{ id: "101", name: "Data Structures ", department: "CSE", days: ["Mon"], start: "09:00", end: "10:00", labId: "101L", pair: 1, teachers: ["Prof. Lalita","Prof. Dorababu"], section: 1, credits:3 },
{ id: "101L", name: "Data Structures  Lab", department: "CSE", days: ["Tue"], start: "10:00", end: "11:00", lectureId: "101", teachers: ["Prof. Lalita","Prof. Dorababu"], section: 1 },

{ id: "102", name: "Algorithms ", department: "CSE", days: ["Wed"], start: "09:00", end: "10:00", labId: "102L", pair: 1, teachers: ["Prof. Kavya","Prof. Rajini"], section: 1,credits:3 },
{ id: "102L", name: "Algorithms  Lab", department: "CSE", days: ["Thu"], start: "09:00", end: "10:00", lectureId: "102", teachers: ["Prof. Kavya","Prof. Rajini"], section: 1 },

// Pair 2
{ id: "103", name: "Operating Systems ", department: "CSE", days: ["Mon"], start: "10:00", end: "11:00", labId: "103L", pair: 2, teachers: ["Prof. Manjusha","Prof. Sourab"], section: 1,credits:3 },
{ id: "103L", name: "OS  Lab", department: "CSE", days: ["Wed"], start: "10:00", end: "11:00", lectureId: "103", teachers: ["Prof. Manjusha","Prof. Sourab"], section: 1 },

{ id: "104", name: "Database Systems ", department: "CSE", days: ["Tue"], start: "11:00", end: "12:00", labId: "104L", pair: 2, teachers: ["Prof. Nilu","Prof. Raja"], section: 1,credits:3 },
{ id: "104L", name: "DB  Lab", department: "CSE", days: ["Thu"], start: "10:00", end: "11:00", lectureId: "104", teachers: ["Prof. Nilu","Prof. Raja"], section: 1 },

// Pair 3
{ id: "105", name: "Computer Networks ", department: "CSE", days: ["Wed"], start: "11:00", end: "12:00", labId: "105L", pair: 3, teachers: ["Prof. Sateesh","Prof. Srinivas"], section: 1 ,credits:3},
{ id: "105L", name: "Networks  Lab", department: "CSE", days: ["Fri"], start: "09:00", end: "10:00", lectureId: "105", teachers: ["Prof. Sateesh","Prof. Srinivas"], section: 1 },

{ id: "106", name: "Software Engineering ", department: "CSE", days: ["Thu"], start: "11:00", end: "12:00", labId: "106L", pair: 3, teachers: ["Prof. Sripathi","Prof. Venkatesh"], section: 1,credits:3 },
{ id: "106L", name: "SE  Lab", department: "CSE", days: ["Mon"], start: "11:00", end: "12:00", lectureId: "106", teachers: ["Prof. Sripathi","Prof. Venkatesh"], section: 1 },

// Pair 4
{ id: "107", name: "Computer Architecture ", department: "CSE", days: ["Mon"], start: "12:00", end: "13:00", labId: "107L", pair: 4, teachers: ["Prof. Baghya","Prof. Jhanshi"], section: 1,credits:3 },
{ id: "107L", name: "Architecture  Lab", department: "CSE", days: ["Tue"], start: "11:00", end: "12:00", lectureId: "107", teachers: ["Prof. Baghya","Prof. Jhanshi"], section: 1 },

{ id: "108", name: "AI & ML Basics ", department: "CSE", days: ["Wed"], start: "12:00", end: "13:00", labId: "108L", pair: 4, teachers: ["Prof. Shukla","Prof. Eswar Lal"], section: 1,credits:3 },
{ id: "108L", name: "AI Lab", department: "CSE", days: ["Thu"], start: "11:00", end: "12:00", lectureId: "108", teachers: ["Prof. Shukla","Prof. Eswar Lal"], section: 1 },

// Pair 5
{ id: "109", name: "Cybersecurity ", department: "CSE", days: ["Thu"], start: "12:00", end: "13:00", labId: "109L", pair: 5, teachers: ["Prof. Somlal","Prof. Vipul"], section: 1,credits:3 },
{ id: "109L", name: "Cyber Lab", department: "CSE", days: ["Fri"], start: "10:00", end: "11:00", lectureId: "109", teachers: ["Prof. Somlal","Prof. Vipul"], section: 1 },

{ id: "110", name: "Cloud Computing", department: "CSE", days: ["Tue"], start: "12:00", end: "13:00", labId: "110L", pair: 5, teachers: ["Prof. Ragini","Prof. Ramadevi"], section: 1,credits:3 },
{ id: "110L", name: "Cloud  Lab", department: "CSE", days: ["Mon"], start: "13:00", end: "14:00", lectureId: "110", teachers: ["Prof. Ragini","Prof. Ramadevi"], section: 1 },

// Pair 6
{ id: "111", name: "Web Technologies", department: "CSE", days: ["Wed"], start: "13:00", end: "14:00", labId: "111L", pair: 6, teachers: ["Prof. Priyaranjan","Prof. Sangme"], section: 1,credits:3 },
{ id: "111L", name: "Web Lab", department: "CSE", days: ["Thu"], start: "12:00", end: "13:00", lectureId: "111", teachers: ["Prof. Priyaranjan","Prof. Sangme"], section: 1 },

{ id: "112", name: "Mobile App Dev", department: "CSE", days: ["Mon"], start: "14:00", end: "15:00", labId: "112L", pair: 6, teachers: ["Prof. Lavanya","Prof. Kowshik"], section: 1 ,credits:3},
{ id: "112L", name: "Mobile Lab", department: "CSE", days: ["Tue"], start: "12:00", end: "13:00", lectureId: "112", teachers: ["Prof. Lavanya","Prof. Kowshik"], section: 1 },

// Pair 7
{ id: "113", name: "Data Science", department: "CSE", days: ["Wed"], start: "14:00", end: "15:00", labId: "113L", pair: 7, teachers: ["Prof. Praveen","Prof. Chidvi"], section: 1,credits:3 },
{ id: "113L", name: "Data Science Lab", department: "CSE", days: ["Fri"], start: "11:00", end: "12:00", lectureId: "113", teachers: ["Prof. Praveen","Prof. Chidvi"], section: 1 },

{ id: "114", name: "Oops", department: "CSE", days: ["Tue"], start: "13:00", end: "14:00", labId: "114L", pair: 7, teachers: ["Prof. Thomas","Prof. Desai"], section: 1 ,credits:3},
{ id: "114L", name: "Oops Lab", department: "CSE", days: ["Mon"], start: "15:00", end: "16:00", lectureId: "114", teachers: ["Prof. Thomas","Prof. Desai"], section: 1 },

// Pair 8
{ id: "115", name: "Machine Learning", department: "CSE", days: ["Wed"], start: "15:00", end: "16:00", labId: "115L", pair: 8, teachers: ["Prof. Kapoor","Prof. Iyer"], section: 1,credits:3 },
{ id: "115L", name: "ML Lab", department: "CSE", days: ["Fri"], start: "12:00", end: "13:00", lectureId: "115", teachers: ["Prof. Kapoor","Prof. Iyer"], section: 1 },

// Pair 9
{ id: "116", name: "Front End Development", department: "CSE", days: ["Thu"], start: "13:00", end: "14:00", labId: "116L", pair: 9, teachers: ["Prof. Gopi","Prof. Vikas"], section: 1,credits:3 },
{ id: "116L", name: "FED Lab", department: "CSE", days: ["Tue"], start: "13:00", end: "14:00", lectureId: "116", teachers: ["Prof. Gopi","Prof. Vikas"], section: 1 },

// Pair 10
{ id: "117", name: "Artificial Intelligence", department: "CSE", days: ["Mon"], start: "15:00", end: "16:00", labId: "117L", pair: 10, teachers: ["Prof. Smitha","Prof. Yamini"], section: 1,credits:3 },
{ id: "117L", name: "AI Lab", department: "CSE", days: ["Thu"], start: "14:00", end: "15:00", lectureId: "117", teachers: ["Prof. Smitha","Prof. Yamini"], section: 1 },

  // === SECTION 2 (Tue-Sat) ===
  // Pair 1
{ id: "201", name: "Data Structures", department: "CSE", days: ["Sat"], start: "09:00", end: "10:00", labId: "201L", pair: 1, teachers: ["Prof. Lalita","Prof. Dorababu"], section: 2 },
{ id: "201L", name: "Data Structures Lab", department: "CSE", days: ["Tue"], start: "10:00", end: "11:00", lectureId: "201", teachers: ["Prof. Lalita","Prof. Dorababu"], section: 2 },

{ id: "202", name: "Algorithms", department: "CSE", days: ["Wed"], start: "09:00", end: "10:00", labId: "202L", pair: 1, teachers: ["Prof. Kavya","Prof. Rajini"], section: 2 },
{ id: "202L", name: "Algorithms Lab", department: "CSE", days: ["Thu"], start: "09:00", end: "10:00", lectureId: "202", teachers: ["Prof. Kavya","Prof. Rajini"], section: 2 },

// Pair 2
{ id: "203", name: "Operating Systems", department: "CSE", days: ["Sat"], start: "10:00", end: "11:00", labId: "203L", pair: 2, teachers: ["Prof. Manjusha","Prof. Sourab"], section: 2 },
{ id: "203L", name: "OS Lab", department: "CSE", days: ["Wed"], start: "10:00", end: "11:00", lectureId: "203", teachers: ["Prof. Manjusha","Prof. Sourab"], section: 2 },

{ id: "204", name: "Database Systems", department: "CSE", days: ["Tue"], start: "11:00", end: "12:00", labId: "204L", pair: 2, teachers: ["Prof. Nilu","Prof. Raja"], section: 2 },
{ id: "204L", name: "DB Lab", department: "CSE", days: ["Thu"], start: "10:00", end: "11:00", lectureId: "204", teachers: ["Prof. Nilu","Prof. Raja"], section: 2 },

// Pair 3
{ id: "205", name: "Computer Networks", department: "CSE", days: ["Wed"], start: "11:00", end: "12:00", labId: "205L", pair: 3, teachers: ["Prof. Sateesh","Prof. Srinivas"], section: 2 },
{ id: "205L", name: "Networks Lab", department: "CSE", days: ["Fri"], start: "09:00", end: "10:00", lectureId: "205", teachers: ["Prof. Sateesh","Prof. Srinivas"], section: 2 },

{ id: "206", name: "Software Engineering", department: "CSE", days: ["Thu"], start: "11:00", end: "12:00", labId: "206L", pair: 3, teachers: ["Prof. Sripathi","Prof. Venkatesh"], section: 2 },
{ id: "206L", name: "SE Lab", department: "CSE", days: ["Sat"], start: "11:00", end: "12:00", lectureId: "206", teachers: ["Prof. Sripathi","Prof. Venkatesh"], section: 2 },

// Pair 4
{ id: "207", name: "Computer Architecture", department: "CSE", days: ["Sat"], start: "12:00", end: "13:00", labId: "207L", pair: 4, teachers: ["Prof. Baghya","Prof. Jhanshi"], section: 2 },
{ id: "207L", name: "Architecture Lab", department: "CSE", days: ["Tue"], start: "11:00", end: "12:00", lectureId: "207", teachers: ["Prof. Baghya","Prof. Jhanshi"], section: 2 },

{ id: "208", name: "AI & ML Basics", department: "CSE", days: ["Wed"], start: "12:00", end: "13:00", labId: "208L", pair: 4, teachers: ["Prof. Shukla","Prof. Eswar Lal"], section: 2 },
{ id: "208L", name: "AI Lab", department: "CSE", days: ["Thu"], start: "11:00", end: "12:00", lectureId: "208", teachers: ["Prof. Shukla","Prof. Eswar Lal"], section: 2 },

// Pair 5
{ id: "209", name: "Cybersecurity", department: "CSE", days: ["Thu"], start: "12:00", end: "13:00", labId: "209L", pair: 5, teachers: ["Prof. Somlal","Prof. Vipul"], section: 2 },
{ id: "209L", name: "Cyber Lab", department: "CSE", days: ["Fri"], start: "10:00", end: "11:00", lectureId: "209", teachers: ["Prof. Somlal","Prof. Vipul"], section: 2 },

{ id: "210", name: "Cloud Computing", department: "CSE", days: ["Tue"], start: "12:00", end: "13:00", labId: "210L", pair: 5, teachers: ["Prof. Ragini","Prof. Ramadevi"], section: 2 },
{ id: "210L", name: "Cloud Lab", department: "CSE", days: ["Sat"], start: "13:00", end: "14:00", lectureId: "210", teachers: ["Prof. Ragini","Prof. Ramadevi"], section: 2 },

// Pair 6
{ id: "211", name: "Web Technologies", department: "CSE", days: ["Wed"], start: "13:00", end: "14:00", labId: "211L", pair: 6, teachers: ["Prof. Priyaranjan","Prof. Sangme"], section: 2 },
{ id: "211L", name: "Web Lab", department: "CSE", days: ["Thu"], start: "12:00", end: "13:00", lectureId: "211", teachers: ["Prof. Priyaranjan","Prof. Sangme"], section: 2 },

{ id: "212", name: "Mobile App Dev", department: "CSE", days: ["Sat"], start: "14:00", end: "15:00", labId: "212L", pair: 6, teachers: ["Prof. Lavanya","Prof. Kowshik"], section: 2 },
{ id: "212L", name: "Mobile Lab", department: "CSE", days: ["Tue"], start: "12:00", end: "13:00", lectureId: "212", teachers: ["Prof. Lavanya","Prof. Kowshik"], section: 2 },

// Pair 7
{ id: "213", name: "Data Science", department: "CSE", days: ["Wed"], start: "14:00", end: "15:00", labId: "213L", pair: 7, teachers: ["Prof. Praveen","Prof. Chidvi"], section: 2 },
{ id: "213L", name: "Data Science Lab", department: "CSE", days: ["Fri"], start: "11:00", end: "12:00", lectureId: "213", teachers: ["Prof. Praveen","Prof. Chidvi"], section: 2 },

{ id: "214", name: "Oops", department: "CSE", days: ["Tue"], start: "13:00", end: "14:00", labId: "214L", pair: 7, teachers: ["Prof. Lokesh","Prof. Desai"], section: 2 },
{ id: "214L", name: "Oops Lab", department: "CSE", days: ["Sat"], start: "15:00", end: "16:00", lectureId: "214", teachers: ["Prof. Thomas","Prof. Desai"], section: 2 },

// Pair 8
{ id: "215", name: "Machine Learning", department: "CSE", days: ["Wed"], start: "15:00", end: "16:00", labId: "215L", pair: 8, teachers: ["Prof. Kapoor","Prof. Iyer"], section: 2 },
{ id: "215L", name: "ML Lab", department: "CSE", days: ["Fri"], start: "12:00", end: "13:00", lectureId: "215", teachers: ["Prof. Kapoor","Prof. Iyer"], section: 2 },

// Pair 9
{ id: "216", name: "Front End Development", department: "CSE", days: ["Thu"], start: "13:00", end: "14:00", labId: "216L", pair: 9, teachers: ["Prof. Gopi","Prof. Vikas"], section: 2 },
{ id: "216L", name: "FED Lab", department: "CSE", days: ["Tue"], start: "13:00", end: "14:00", lectureId: "216", teachers: ["Prof. Gopi","Prof. Vikas"], section: 2 },

// Pair 10
{ id: "217", name: "Artificial Intelligence", department: "CSE", days: ["Sat"], start: "15:00", end: "16:00", labId: "217L", pair: 10, teachers: ["Prof. Smitha","Prof. Yamini"], section: 2 },
{ id: "217L", name: "AI Lab", department: "CSE", days: ["Thu"], start: "14:00", end: "15:00", lectureId: "217", teachers: ["Prof. Smitha","Prof. Yamini"], section: 2 },

  // === SECTION 1 (Mon-Fri) ===
  // Pair 1
  { id: "301", name: "Signals & Systems", department: "ECE", days: ["Mon"], start: "08:00", end: "09:00", labId: "301L", pair: 1, teachers: ["Prof. Roy","Prof. Jain"], section: 1 },
  { id: "302", name: "Analog Electronics", department: "ECE", days: ["Tue"], start: "09:00", end: "10:00", labId: "302L", pair: 1, teachers: ["Prof. Roy","Prof. Jain"], section: 1 },
  { id: "301L", name: "Signals Lab", department: "ECE", days: ["Mon"], start: "14:00", end: "16:00", lectureId: "301", teachers: ["Prof. Roy","Prof. Jain"], section: 1 },
  { id: "302L", name: "Analog Lab", department: "ECE", days: ["Tue"], start: "14:00", end: "16:00", lectureId: "302", teachers: ["Prof. Roy","Prof. Jain"], section: 1 },

  // Pair 2
  { id: "303", name: "Digital Electronics", department: "ECE", days: ["Wed"], start: "08:00", end: "09:00", labId: "303L", pair: 2, teachers: ["Prof. Sharma","Prof. Iyer"], section: 1 },
  { id: "304", name: "Microprocessors", department: "ECE", days: ["Thu"], start: "09:00", end: "10:00", labId: "304L", pair: 2, teachers: ["Prof. Sharma","Prof. Iyer"], section: 1 },
  { id: "303L", name: "Digital Lab", department: "ECE", days: ["Wed"], start: "14:00", end: "16:00", lectureId: "303", teachers: ["Prof. Sharma","Prof. Iyer"], section: 1 },
  { id: "304L", name: "Micro Lab", department: "ECE", days: ["Thu"], start: "14:00", end: "16:00", lectureId: "304", teachers: ["Prof. Sharma","Prof. Iyer"], section: 1 },

  // Pair 3
  { id: "305", name: "Communication Systems", department: "ECE", days: ["Fri"], start: "08:00", end: "09:00", labId: "305L", pair: 3, teachers: ["Prof. Verma","Prof. Das"], section: 1 },
  { id: "306", name: "Control Systems", department: "ECE", days: ["Mon"], start: "10:00", end: "11:00", labId: "306L", pair: 3, teachers: ["Prof. Verma","Prof. Das"], section: 1 },
  { id: "305L", name: "Comm Lab", department: "ECE", days: ["Fri"], start: "14:00", end: "16:00", lectureId: "305", teachers: ["Prof. Verma","Prof. Das"], section: 1 },
  { id: "306L", name: "Control Lab", department: "ECE", days: ["Mon"], start: "16:00", end: "18:00", lectureId: "306", teachers: ["Prof. Verma","Prof. Das"], section: 1 },

  // Pair 4
  { id: "307", name: "VLSI Design", department: "ECE", days: ["Tue"], start: "10:00", end: "11:00", labId: "307L", pair: 4, teachers: ["Prof. Nair","Prof. Gupta"], section: 1 },
  { id: "308", name: "Embedded Systems", department: "ECE", days: ["Wed"], start: "09:00", end: "10:00", labId: "308L", pair: 4, teachers: ["Prof. Nair","Prof. Gupta"], section: 1 },
  { id: "307L", name: "VLSI Lab", department: "ECE", days: ["Tue"], start: "16:00", end: "18:00", lectureId: "307", teachers: ["Prof. Nair","Prof. Gupta"], section: 1 },
  { id: "308L", name: "Embedded Lab", department: "ECE", days: ["Wed"], start: "16:00", end: "18:00", lectureId: "308", teachers: ["Prof. Nair","Prof. Gupta"], section: 1 },

  // Pair 5
  { id: "309", name: "Microwave Engineering", department: "ECE", days: ["Thu"], start: "10:00", end: "11:00", labId: "309L", pair: 5, teachers: ["Prof. Saxena","Prof. Banerjee"], section: 1 },
  { id: "310", name: "Antenna & Propagation", department: "ECE", days: ["Fri"], start: "09:00", end: "10:00", labId: "310L", pair: 5, teachers: ["Prof. Saxena","Prof. Banerjee"], section: 1 },
  { id: "309L", name: "Microwave Lab", department: "ECE", days: ["Thu"], start: "16:00", end: "18:00", lectureId: "309", teachers: ["Prof. Saxena","Prof. Banerjee"], section: 1 },
  { id: "310L", name: "Antenna Lab", department: "ECE", days: ["Fri"], start: "16:00", end: "18:00", lectureId: "310", teachers: ["Prof. Saxena","Prof. Banerjee"], section: 1 },

  // Pair 6
  { id: "311", name: "Digital Signal Processing", department: "ECE", days: ["Mon"], start: "11:00", end: "12:00", labId: "311L", pair: 6, teachers: ["Prof. Iyer","Prof. Thomas"], section: 1 },
  { id: "312", name: "Instrumentation", department: "ECE", days: ["Tue"], start: "11:00", end: "12:00", labId: "312L", pair: 6, teachers: ["Prof. Iyer","Prof. Thomas"], section: 1 },
  { id: "311L", name: "DSP Lab", department: "ECE", days: ["Mon"], start: "16:00", end: "18:00", lectureId: "311", teachers: ["Prof. Iyer","Prof. Thomas"], section: 1 },
  { id: "312L", name: "Instrumentation Lab", department: "ECE", days: ["Tue"], start: "16:00", end: "18:00", lectureId: "312", teachers: ["Prof. Iyer","Prof. Thomas"], section: 1 },

  // Pair 7
  { id: "313", name: "Power Electronics", department: "ECE", days: ["Wed"], start: "11:00", end: "12:00", labId: "313L", pair: 7, teachers: ["Prof. Das","Prof. Desai"], section: 1 },
  { id: "314", name: "Renewable Energy Systems", department: "ECE", days: ["Thu"], start: "11:00", end: "12:00", labId: "314L", pair: 7, teachers: ["Prof. Das","Prof. Desai"], section: 1 },
  { id: "313L", name: "Power Electronics Lab", department: "ECE", days: ["Wed"], start: "16:00", end: "18:00", lectureId: "313", teachers: ["Prof. Das","Prof. Desai"], section: 1 },
  { id: "314L", name: "Renewable Lab", department: "ECE", days: ["Thu"], start: "14:00", end: "16:00", lectureId: "314", teachers: ["Prof. Das","Prof. Desai"], section: 1 },
  // === SECTION 2 (Tue-Sat) ===
  // Pair 1
  { id: "401", name: "Signals & Systems", department: "ECE", days: ["Mon"], start: "09:00", end: "10:00", labId: "401L", pair: 1, teachers: ["Prof. Roy","Prof. Jain"], section: 2 },
  { id: "402", name: "Analog Electronics", department: "ECE", days: ["Tue"], start: "10:00", end: "11:00", labId: "402L", pair: 1, teachers: ["Prof. Roy","Prof. Jain"], section: 2 },
  { id: "401L", name: "Signals Lab", department: "ECE", days: ["Mon"], start: "16:00", end: "18:00", lectureId: "401", teachers: ["Prof. Roy","Prof. Jain"], section: 2 },
  { id: "402L", name: "Analog Lab", department: "ECE", days: ["Tue"], start: "14:00", end: "16:00", lectureId: "402", teachers: ["Prof. Roy","Prof. Jain"], section: 2 },

  // Pair 2
  { id: "403", name: "Digital Electronics", department: "ECE", days: ["Wed"], start: "09:00", end: "10:00", labId: "403L", pair: 2, teachers: ["Prof. Sharma","Prof. Iyer"], section: 2 },
  { id: "404", name: "Microprocessors", department: "ECE", days: ["Thu"], start: "10:00", end: "11:00", labId: "404L", pair: 2, teachers: ["Prof. Sharma","Prof. Iyer"], section: 2 },
  { id: "403L", name: "Digital Lab", department: "ECE", days: ["Wed"], start: "14:00", end: "16:00", lectureId: "403", teachers: ["Prof. Sharma","Prof. Iyer"], section: 2 },
  { id: "404L", name: "Micro Lab", department: "ECE", days: ["Thu"], start: "16:00", end: "18:00", lectureId: "404", teachers: ["Prof. Sharma","Prof. Iyer"], section: 2 },

  // Pair 3
  { id: "405", name: "Communication Systems", department: "ECE", days: ["Fri"], start: "09:00", end: "10:00", labId: "405L", pair: 3, teachers: ["Prof. Verma","Prof. Das"], section: 2 },
  { id: "406", name: "Control Systems", department: "ECE", days: ["Mon"], start: "11:00", end: "12:00", labId: "406L", pair: 3, teachers: ["Prof. Verma","Prof. Das"], section: 2 },
  { id: "405L", name: "Comm Lab", department: "ECE", days: ["Fri"], start: "14:00", end: "16:00", lectureId: "405", teachers: ["Prof. Verma","Prof. Das"], section: 2 },
  { id: "406L", name: "Control Lab", department: "ECE", days: ["Mon"], start: "16:00", end: "18:00", lectureId: "406", teachers: ["Prof. Verma","Prof. Das"], section: 2 },

  // Pair 4
  { id: "407", name: "VLSI Design", department: "ECE", days: ["Tue"], start: "11:00", end: "12:00", labId: "407L", pair: 4, teachers: ["Prof. Nair","Prof. Gupta"], section: 2 },
  { id: "408", name: "Embedded Systems", department: "ECE", days: ["Wed"], start: "10:00", end: "11:00", labId: "408L", pair: 4, teachers: ["Prof. Nair","Prof. Gupta"], section: 2 },
  { id: "407L", name: "VLSI Lab", department: "ECE", days: ["Tue"], start: "16:00", end: "18:00", lectureId: "407", teachers: ["Prof. Nair","Prof. Gupta"], section: 2 },
  { id: "408L", name: "Embedded Lab", department: "ECE", days: ["Wed"], start: "16:00", end: "18:00", lectureId: "408", teachers: ["Prof. Nair","Prof. Gupta"], section: 2 },

  // Pair 5
  { id: "409", name: "Microwave Engineering", department: "ECE", days: ["Thu"], start: "11:00", end: "12:00", labId: "409L", pair: 5, teachers: ["Prof. Saxena","Prof. Banerjee"], section: 2 },
  { id: "410", name: "Antenna & Propagation", department: "ECE", days: ["Fri"], start: "10:00", end: "11:00", labId: "410L", pair: 5, teachers: ["Prof. Saxena","Prof. Banerjee"], section: 2 },
  { id: "409L", name: "Microwave Lab", department: "ECE", days: ["Thu"], start: "14:00", end: "16:00", lectureId: "409", teachers: ["Prof. Saxena","Prof. Banerjee"], section: 2 },
  { id: "410L", name: "Antenna Lab", department: "ECE", days: ["Fri"], start: "14:00", end: "16:00", lectureId: "410", teachers: ["Prof. Saxena","Prof. Banerjee"], section: 2 },

  // Pair 6
  { id: "411", name: "Digital Signal Processing", department: "ECE", days: ["Mon"], start: "12:00", end: "13:00", labId: "411L", pair: 6, teachers: ["Prof. Iyer","Prof. Thomas"], section: 2 },
  { id: "412", name: "Instrumentation", department: "ECE", days: ["Tue"], start: "12:00", end: "13:00", labId: "412L", pair: 6, teachers: ["Prof. Iyer","Prof. Thomas"], section: 2 },
  { id: "411L", name: "DSP Lab", department: "ECE", days: ["Mon"], start: "14:00", end: "16:00", lectureId: "411", teachers: ["Prof. Iyer","Prof. Thomas"], section: 2 },
  { id: "412L", name: "Instrumentation Lab", department: "ECE", days: ["Tue"], start: "16:00", end: "18:00", lectureId: "412", teachers: ["Prof. Iyer","Prof. Thomas"], section: 2 },

  // Pair 7
  { id: "413", name: "Power Electronics", department: "ECE", days: ["Wed"], start: "11:00", end: "12:00", labId: "413L", pair: 7, teachers: ["Prof. Das","Prof. Desai"], section: 2 },
  { id: "414", name: "Renewable Energy Systems", department: "ECE", days: ["Thu"], start: "12:00", end: "13:00", labId: "414L", pair: 7, teachers: ["Prof. Das","Prof. Desai"], section: 2 },
  { id: "413L", name: "Power Electronics Lab", department: "ECE", days: ["Wed"], start: "14:00", end: "16:00", lectureId: "413", teachers: ["Prof. Das","Prof. Desai"], section: 2 },
  { id: "414L", name: "Renewable Lab", department: "ECE", days: ["Thu"], start: "16:00", end: "18:00", lectureId: "414", teachers: ["Prof. Das","Prof. Desai"], section: 2 },
  // ================= MECHANICAL ENGINEERING =================
  // === SECTION 1 ===
  // Pair 1
  { id: "501", name: "Thermodynamics I", department: "ME", days: ["Mon"], start: "08:00", end: "09:00", labId: "501L", pair: 1, teachers: ["Prof. Rao","Prof. Iyer"], section: 1 },
  { id: "502", name: "Fluid Mechanics I", department: "ME", days: ["Tue"], start: "09:00", end: "10:00", labId: "502L", pair: 1, teachers: ["Prof. Rao","Prof. Iyer"], section: 1 },
  { id: "501L", name: "Thermodynamics Lab", department: "ME", days: ["Mon"], start: "14:00", end: "16:00", lectureId: "501", teachers: ["Prof. Rao","Prof. Iyer"], section: 1 },
  { id: "502L", name: "Fluid Mechanics Lab", department: "ME", days: ["Tue"], start: "14:00", end: "16:00", lectureId: "502", teachers: ["Prof. Rao","Prof. Iyer"], section: 1 },

  // Pair 2
  { id: "503", name: "Engineering Mechanics", department: "ME", days: ["Wed"], start: "08:00", end: "09:00", labId: "503L", pair: 2, teachers: ["Prof. Sharma","Prof. Patel"], section: 1 },
  { id: "504", name: "Strength of Materials", department: "ME", days: ["Thu"], start: "09:00", end: "10:00", labId: "504L", pair: 2, teachers: ["Prof. Sharma","Prof. Patel"], section: 1 },
  { id: "503L", name: "Mechanics Lab", department: "ME", days: ["Wed"], start: "14:00", end: "16:00", lectureId: "503", teachers: ["Prof. Sharma","Prof. Patel"], section: 1 },
  { id: "504L", name: "Materials Lab", department: "ME", days: ["Thu"], start: "14:00", end: "16:00", lectureId: "504", teachers: ["Prof. Sharma","Prof. Patel"], section: 1 },

  // Pair 3
  { id: "505", name: "Manufacturing Processes", department: "ME", days: ["Fri"], start: "08:00", end: "09:00", labId: "505L", pair: 3, teachers: ["Prof. Verma","Prof. Gupta"], section: 1 },
  { id: "506", name: "Dynamics of Machines", department: "ME", days: ["Mon"], start: "09:00", end: "10:00", labId: "506L", pair: 3, teachers: ["Prof. Verma","Prof. Gupta"], section: 1 },
  { id: "505L", name: "Manufacturing Lab", department: "ME", days: ["Fri"], start: "14:00", end: "16:00", lectureId: "505", teachers: ["Prof. Verma","Prof. Gupta"], section: 1 },
  { id: "506L", name: "Dynamics Lab", department: "ME", days: ["Mon"], start: "16:00", end: "18:00", lectureId: "506", teachers: ["Prof. Verma","Prof. Gupta"], section: 1 },

  // Pair 4
  { id: "507", name: "Kinematics of Machines", department: "ME", days: ["Tue"], start: "10:00", end: "11:00", labId: "507L", pair: 4, teachers: ["Prof. Nair","Prof. Menon"], section: 1 },
  { id: "508", name: "Heat Transfer", department: "ME", days: ["Wed"], start: "09:00", end: "10:00", labId: "508L", pair: 4, teachers: ["Prof. Nair","Prof. Menon"], section: 1 },
  { id: "507L", name: "Kinematics Lab", department: "ME", days: ["Tue"], start: "16:00", end: "18:00", lectureId: "507", teachers: ["Prof. Nair","Prof. Menon"], section: 1 },
  { id: "508L", name: "Heat Transfer Lab", department: "ME", days: ["Wed"], start: "16:00", end: "18:00", lectureId: "508", teachers: ["Prof. Nair","Prof. Menon"], section: 1 },

  // Pair 5
  { id: "509", name: "Machine Design I", department: "ME", days: ["Thu"], start: "10:00", end: "11:00", labId: "509L", pair: 5, teachers: ["Prof. Kulkarni","Prof. Saxena"], section: 1 },
  { id: "510", name: "Industrial Engineering", department: "ME", days: ["Fri"], start: "09:00", end: "10:00", labId: "510L", pair: 5, teachers: ["Prof. Kulkarni","Prof. Saxena"], section: 1 },
  { id: "509L", name: "Design Lab", department: "ME", days: ["Thu"], start: "16:00", end: "18:00", lectureId: "509", teachers: ["Prof. Kulkarni","Prof. Saxena"], section: 1 },
  { id: "510L", name: "Industrial Lab", department: "ME", days: ["Fri"], start: "16:00", end: "18:00", lectureId: "510", teachers: ["Prof. Kulkarni","Prof. Saxena"], section: 1 },

  // Pair 6
  { id: "511", name: "Automobile Engineering", department: "ME", days: ["Mon"], start: "11:00", end: "12:00", labId: "511L", pair: 6, teachers: ["Prof. Desai","Prof. Singh"], section: 1 },
  { id: "512", name: "Refrigeration & AC", department: "ME", days: ["Tue"], start: "11:00", end: "12:00", labId: "512L", pair: 6, teachers: ["Prof. Desai","Prof. Singh"], section: 1 },
  { id: "511L", name: "Automobile Lab", department: "ME", days: ["Mon"], start: "14:00", end: "16:00", lectureId: "511", teachers: ["Prof. Desai","Prof. Singh"], section: 1 },
  { id: "512L", name: "RAC Lab", department: "ME", days: ["Tue"], start: "14:00", end: "16:00", lectureId: "512", teachers: ["Prof. Desai","Prof. Singh"], section: 1 },

  // Pair 7
  { id: "513", name: "Robotics Basics", department: "ME", days: ["Wed"], start: "11:00", end: "12:00", labId: "513L", pair: 7, teachers: ["Prof. Thomas","Prof. Banerjee"], section: 1 },
  { id: "514", name: "Mechatronics", department: "ME", days: ["Thu"], start: "11:00", end: "12:00", labId: "514L", pair: 7, teachers: ["Prof. Thomas","Prof. Banerjee"], section: 1 },
  { id: "513L", name: "Robotics Lab", department: "ME", days: ["Wed"], start: "14:00", end: "16:00", lectureId: "513", teachers: ["Prof. Thomas","Prof. Banerjee"], section: 1 },
  { id: "514L", name: "Mechatronics Lab", department: "ME", days: ["Thu"], start: "14:00", end: "16:00", lectureId: "514", teachers: ["Prof. Thomas","Prof. Banerjee"], section: 1 },
  // === SECTION 2 ===
  // Pair 1
  { id: "601", name: "Thermodynamics II", department: "ME", days: ["Mon"], start: "08:00", end: "09:00", labId: "601L", pair: 1, teachers: ["Prof. Rao","Prof. Iyer"], section: 2 },
  { id: "602", name: "Fluid Mechanics II", department: "ME", days: ["Tue"], start: "09:00", end: "10:00", labId: "602L", pair: 1, teachers: ["Prof. Rao","Prof. Iyer"], section: 2 },
  { id: "601L", name: "Thermodynamics II Lab", department: "ME", days: ["Mon"], start: "14:00", end: "16:00", lectureId: "601", teachers: ["Prof. Rao","Prof. Iyer"], section: 2 },
  { id: "602L", name: "Fluid Mechanics II Lab", department: "ME", days: ["Tue"], start: "14:00", end: "16:00", lectureId: "602", teachers: ["Prof. Rao","Prof. Iyer"], section: 2 },

  // Pair 2
  { id: "603", name: "Engineering Mechanics II", department: "ME", days: ["Wed"], start: "08:00", end: "09:00", labId: "603L", pair: 2, teachers: ["Prof. Sharma","Prof. Patel"], section: 2 },
  { id: "604", name: "Strength of Materials II", department: "ME", days: ["Thu"], start: "09:00", end: "10:00", labId: "604L", pair: 2, teachers: ["Prof. Sharma","Prof. Patel"], section: 2 },
  { id: "603L", name: "Mechanics II Lab", department: "ME", days: ["Wed"], start: "14:00", end: "16:00", lectureId: "603", teachers: ["Prof. Sharma","Prof. Patel"], section: 2 },
  { id: "604L", name: "Materials II Lab", department: "ME", days: ["Thu"], start: "14:00", end: "16:00", lectureId: "604", teachers: ["Prof. Sharma","Prof. Patel"], section: 2 },

  // Pair 3
  { id: "605", name: "Manufacturing Processes II", department: "ME", days: ["Fri"], start: "08:00", end: "09:00", labId: "605L", pair: 3, teachers: ["Prof. Verma","Prof. Gupta"], section: 2 },
  { id: "606", name: "Dynamics of Machines II", department: "ME", days: ["Mon"], start: "09:00", end: "10:00", labId: "606L", pair: 3, teachers: ["Prof. Verma","Prof. Gupta"], section: 2 },
  { id: "605L", name: "Manufacturing II Lab", department: "ME", days: ["Fri"], start: "14:00", end: "16:00", lectureId: "605", teachers: ["Prof. Verma","Prof. Gupta"], section: 2 },
  { id: "606L", name: "Dynamics II Lab", department: "ME", days: ["Mon"], start: "16:00", end: "18:00", lectureId: "606", teachers: ["Prof. Verma","Prof. Gupta"], section: 2 },

  // Pair 4
  { id: "607", name: "Kinematics of Machines II", department: "ME", days: ["Tue"], start: "10:00", end: "11:00", labId: "607L", pair: 4, teachers: ["Prof. Nair","Prof. Menon"], section: 2 },
  { id: "608", name: "Heat Transfer II", department: "ME", days: ["Wed"], start: "09:00", end: "10:00", labId: "608L", pair: 4, teachers: ["Prof. Nair","Prof. Menon"], section: 2 },
  { id: "607L", name: "Kinematics II Lab", department: "ME", days: ["Tue"], start: "16:00", end: "18:00", lectureId: "607", teachers: ["Prof. Nair","Prof. Menon"], section: 2 },
  { id: "608L", name: "Heat Transfer II Lab", department: "ME", days: ["Wed"], start: "16:00", end: "18:00", lectureId: "608", teachers: ["Prof. Nair","Prof. Menon"], section: 2 },

  // Pair 5
  { id: "609", name: "Machine Design II", department: "ME", days: ["Thu"], start: "10:00", end: "11:00", labId: "609L", pair: 5, teachers: ["Prof. Kulkarni","Prof. Saxena"], section: 2 },
  { id: "610", name: "Industrial Engineering II", department: "ME", days: ["Fri"], start: "09:00", end: "10:00", labId: "610L", pair: 5, teachers: ["Prof. Kulkarni","Prof. Saxena"], section: 2 },
  { id: "609L", name: "Design II Lab", department: "ME", days: ["Thu"], start: "16:00", end: "18:00", lectureId: "609", teachers: ["Prof. Kulkarni","Prof. Saxena"], section: 2 },
  { id: "610L", name: "Industrial II Lab", department: "ME", days: ["Fri"], start: "16:00", end: "18:00", lectureId: "610", teachers: ["Prof. Kulkarni","Prof. Saxena"], section: 2 },

  // Pair 6
  { id: "611", name: "Automobile Engineering II", department: "ME", days: ["Mon"], start: "11:00", end: "12:00", labId: "611L", pair: 6, teachers: ["Prof. Desai","Prof. Singh"], section: 2 },
  { id: "612", name: "Refrigeration & AC II", department: "ME", days: ["Tue"], start: "11:00", end: "12:00", labId: "612L", pair: 6, teachers: ["Prof. Desai","Prof. Singh"], section: 2 },
  { id: "611L", name: "Automobile II Lab", department: "ME", days: ["Mon"], start: "14:00", end: "16:00", lectureId: "611", teachers: ["Prof. Desai","Prof. Singh"], section: 2 },
  { id: "612L", name: "RAC II Lab", department: "ME", days: ["Tue"], start: "14:00", end: "16:00", lectureId: "612", teachers: ["Prof. Desai","Prof. Singh"], section: 2 },

  // Pair 7
  { id: "613", name: "Robotics Basics II", department: "ME", days: ["Wed"], start: "11:00", end: "12:00", labId: "613L", pair: 7, teachers: ["Prof. Thomas","Prof. Banerjee"], section: 2 },
  { id: "614", name: "Mechatronics II", department: "ME", days: ["Thu"], start: "11:00", end: "12:00", labId: "614L", pair: 7, teachers: ["Prof. Thomas","Prof. Banerjee"], section: 2 },
  { id: "613L", name: "Robotics II Lab", department: "ME", days: ["Wed"], start: "14:00", end: "16:00", lectureId: "613", teachers: ["Prof. Thomas","Prof. Banerjee"], section: 2 },
  { id: "614L", name: "Mechatronics II Lab", department: "ME", days: ["Thu"], start: "14:00", end: "16:00", lectureId: "614", teachers: ["Prof. Thomas","Prof. Banerjee"], section: 2 },
];


