# Information and Communication Technology (ICT) — UGC NET Paper 1 notes

> **Scope:** Paper 1, Unit 8: ICT abbreviations and terminology; Internet, intranet, e-mail and conferencing; digital initiatives in higher education; ICT and governance.
> **Source:** 393 questions (368 previous-year questions, June 2009 to June 2026, and 25 mock questions for December 2026), the official syllabus and the June 2024 to June 2026 pattern analysis.
> **How to use:** Read the High-priority sections first. Learn every table and every "Exam traps" list. Practise the number-system and storage calculations with pen and paper. Use the last-day sheet and the self-test in the final 24 hours.

## Frequency at a glance

Counts are previous-year questions only (mocks excluded). Unit 8 has about 5 questions in every shift.

| Subtopic | 2009–17 | 2018–23 | 2024–26 | Priority |
|---|---:|---:|---:|---|
| Software, OS, languages, translators, licences | 15 | 11 | 18 | **High** |
| Networking: types, devices, IP/MAC, protocols, modes | 9 | 14 | 17 | **High** |
| Hardware (CPU, I/O devices) and memory/storage | 10 | 16 | 23 | **High** |
| Number systems and data units/storage calculations | 21 | 14 | 12 | **High** |
| Abbreviations (full forms, "incorrectly matched") | 14 | 5 | 14 | **High** |
| Cyber security and malware | 4 | 8 | 11 | Med (rising fast) |
| Internet and web: URL, browsers, Web 2.0/3.0, social media, cloud | 16 | 20 | 7 | Med |
| Computer generations, types, history | 0 | 5 | 10 | Med |
| Office software (Word, Excel, PowerPoint) | 2 | 11 | 2 | Med |
| Digital initiatives in higher education | 3 | 1 | 7 | Med |
| E-mail | 2 | 5 | 2 | Med |
| File formats and extensions | 3 | 3 | 2 | Low |
| Conferencing, VoIP, synchronous vs asynchronous | 0 | 3 | 3 | Low (gap, likely) |
| Emerging technology (AI, IoT, quantum, OLED, RFID) | 1 | 6 | 2 | Low |
| ICT and governance | 1 | 6 | 0 | Low (gap, likely) |
| General knowledge oddities | 5 | 2 | 2 | Low |
| **Total** | **106** | **130** | **132** | |

**Question types since June 2024 (132 ICT items):** single choice 49, statement selection 29, match list 25, sequence 25, assertion–reason 4 (all 4 in the December 2025 cycle). Single choice is falling; match, sequence and assertion–reason are rising. About 1 in 7 ICT stems is negative ("NOT", "incorrectly matched", "WRONG").

---

## ICT: abbreviations and terminology

### 1. Hardware: CPU and its parts

**The computer system.** Input → Processing (CPU) → Output, with Storage. The CPU is the "brain" of the computer.

| Part | Function |
|---|---|
| ALU (Arithmetic Logic Unit) | Does arithmetic (add, subtract) and logic (compare). A computer "adds and compares" data here. |
| CU (Control Unit) | Directs the flow of data and instructions inside the CPU and to input/output. It is **not** the ALU. |
| Registers | Tiny, fastest memory inside the CPU. |
| Motherboard (system board) | Main circuit board. It holds the chips and lets the processor and other hardware communicate. |
| Bus | Set of wires that carries data, addresses and control signals. |
| Clock | Sets the speed of the CPU. Clock speed is measured in **hertz (MHz/GHz)**, not in megabytes. |

**CPU registers (mock pattern):**

| Register | Holds |
|---|---|
| Program Counter (PC) | Address of the **next** instruction to fetch |
| Instruction Register (IR) | The instruction now being decoded and executed |
| Memory Address Register (MAR) | Address of the memory location now being read or written |
| Memory Data/Buffer Register (MDR/MBR) | The data word that just came from memory or goes to memory |
| Accumulator | Result of ALU operations |

**Machine (instruction) cycle:** 1. Fetch → 2. Decode → 3. Execute → 4. Store (write back).

**CPU facts NTA uses:** Intel and AMD make CPUs. Most CPUs need fans or heat sinks. Modern CPUs **can** have many cores (dual-core, quad-core).

**Processor architectures (June 2025):**

| Type | Key feature |
|---|---|
| CISC (Complex Instruction Set Computer) | Many complex instructions; makes the job of machine-language programmers easier |
| RISC (Reduced Instruction Set Computer) | Small, simple instruction set |
| EPIC (Explicitly Parallel Instruction Computing) | Uses explicit parallelism (Intel Itanium) |
| Multicore | Many cores on one chip; the operating system assigns tasks to cores |

**Start-up (booting) chain:**
1. Switch on the power.
2. The CPU runs the **BIOS** (Basic Input/Output System). BIOS is firmware stored in **ROM**.
3. BIOS runs **POST** (Power-On Self-Test). POST tests the hardware.
4. The **bootstrap loader** loads the operating system from secondary storage into RAM.

| Term | Meaning |
|---|---|
| BIOS | Starts and tests hardware, then loads the OS. Stored in ROM. |
| CMOS | Small battery-powered memory. Stores date, time and BIOS settings. |
| POST | Self-test done by the BIOS at start-up. |
| Device driver | Software through which the OS talks to a device controller. |
| Firmware | Software stored permanently in hardware (ROM, flash). BIOS is firmware. |

**Hardware vs not hardware.** Hardware: motherboard, registers, flip-flop, bus, switch, mouse, stylus, pen drive. **Not hardware:** algorithm, Windows, spreadsheet, Excel (these are logic or software).

**Moore's Law (Gordon Moore, Intel co-founder, 1965):** the number of transistors on a chip doubles about every two years. NTA's key wording: "processing power doubles every 18 months to two years".

**Douglas Engelbart** invented the computer **mouse** (1960s). Tim Berners-Lee invented the WWW. Bill Gates co-founded Microsoft.

### 2. Input, output and storage devices

| Input only | Output only | Both / storage |
|---|---|---|
| Keyboard, mouse, trackball, joystick, touchpad, light pen, stylus, graphic tablet (digitiser), scanner, microphone, webcam, barcode reader, OCR, OMR, MICR, chip (card) reader, RFID reader, biometric scanner, Braille keyboard, foot mouse | Monitor (CRT, LCD, LED, OLED), printer, **plotter**, speaker, headphones, projector | Touchscreen (input + output); storage: DVD-R, CD-RW, pen drive, hard disk (these are **not** input devices) |

- **Pointing devices:** mouse, trackball, touchpad, touchscreen, joystick, graphic tablet, light pen.
- **For a visually impaired student:** microphone (speech input) and Braille keyboard. A speaker is output. A joystick and a foot mouse need sight.
- **Voice narration in PowerPoint** needs a **sound card and a microphone** only. An Internet connection, speakers or a video port are not needed to record.
- **Wireless mouse** uses radio waves. **Optical mouse** uses (infrared/LED) light. **LCD** is an output device. **OCR** reads car number plates.

**Automatic data capture:**

| Method | What it reads |
|---|---|
| OCR (Optical Character Recognition) | Printed or typed text from hard copy into editable computer text |
| OMR (Optical Mark Recognition/Reader) | Pencil or pen marks in fixed positions (MCQ answer sheets) |
| MICR (Magnetic Ink Character Recognition) | Characters printed in magnetic ink at the bottom of bank cheques |
| RFID (Radio Frequency Identification) | Tags with a microchip and antenna, read by radio waves from a distance (FASTag, library books) |
| Barcode reader | Bar codes on products |
| Biometrics | Fingerprint, retina, face. This is **not** RFID. |

**Matching devices to tasks (Dec 2023):** select from a list → mouse; type into a database → keyboard; MCQ marks → OMR; data from a bank card → chip reader.

**Keyboard keys (Dec 2025):** digit keys → numeric keypad; special-character keys → +, @, &; non-printable keys → Backspace, Return (Enter), Spacebar; function keys → F1 to F12. A standard keyboard has **no F13** key.

**Display technology: OLED (Organic Light-Emitting Diode):** each pixel makes its own light, so OLED needs **no backlight**. OLED is thinner, lighter and more flexible than LCD/LED. It gives brighter, more vivid colours and a wider viewing angle. It uses less power and makes less heat.

**Sensors** are used in control and monitoring: burglar alarms, automatic doors, street lights. Making a slide master or a spreadsheet does not use sensors.

**Exam traps**
- "Clock speed in megabytes" is false. Use GHz.
- "CPU cannot have multiple cores" is false.
- "ALU is a control unit" is false.
- Plotter is output; DVD-R is storage; touchscreen is both.

**How NTA asks it:** match device ↔ function (CPU processes instructions, monitor displays output, RAM stores temporarily, hard disk stores permanently); "Which are input devices only?" (5 items, answer 3); "Which term is NOT related to hardware?" (Algorithm, Windows).

### 3. Memory and storage

**Primary vs secondary storage**

| Feature | Primary (main) | Secondary |
|---|---|---|
| Members | RAM, ROM, cache (and CPU registers) | HDD, SSD, CD/DVD/Blu-ray, pen drive, memory card, magnetic tape |
| Access by CPU | Direct | Through main memory |
| Speed | Faster | Slower |
| Cost per unit of storage | Higher | Lower |
| Persistence | RAM is not persistent (volatile) | Persistent (non-volatile) |

A program is stored in secondary storage. To run it, the computer **loads it from secondary storage into RAM**. Then the CPU executes it. Software is **not** executed directly from secondary storage.

**RAM vs ROM**

| | RAM (Random Access Memory) | ROM (Read Only Memory) |
|---|---|---|
| Volatile? | Yes: loses data when power goes off | No: keeps data without power |
| Read/write | Read and write | Read only (normally) |
| Use | Temporary store of running programs and data | Start-up routine (BIOS) |
| Types | SRAM, DRAM | PROM, EPROM, EEPROM, flash |

- **DRAM (Dynamic RAM):** uses capacitors, needs refreshing, cheaper. It is the most common main memory.
- **SRAM (Static RAM):** uses flip-flops, faster and costlier. Used for **cache**.
- **Cache:** small, very fast memory on or near the CPU. It holds data about currently running programs.
- **Flash memory:** a form of EEPROM. Used in pen drives, SSDs, memory cards, digital cameras, smartphones and embedded devices (washing machines).
- **Virtual memory:** part of the hard disk used as if it were main memory. It gives "an illusion of an extremely large main memory".
- **Volatile:** SRAM, DRAM, cache, CPU registers. **Non-volatile:** ROM, PROM, EPROM, EEPROM, flash, HDD, SSD, optical discs, tape.

**Memory hierarchy (fastest/costliest at the top)**

1. CPU registers
2. Cache memory
3. Main memory (RAM)
4. Solid-state storage (SSD)
5. Magnetic hard disk (HDD)
6. Optical disk (CD/DVD/Blu-ray)
7. Magnetic tape

Moving **down**: cost per bit **decreases**, access time **increases** (slower), capacity increases.

**Optical disc capacity (increasing):** CD-ROM (~700 MB) < DVD (4.7 GB single layer) < Blu-ray (25 GB per layer; stores HD movies) < hard disk (hundreds of GB to TB).

**Hard disk structure:** platter → tracks → **sectors**. A cluster is a group of sectors.

**Other storage terms**

| Term | Meaning |
|---|---|
| SSD (Solid State Drive) | Flash storage, no moving parts. Faster, lighter, smaller and uses less power than an HDD. |
| Cloud storage | Data stored on servers on the Internet |
| Burning | Writing (copying) files to a CD/DVD |
| Ripping | Copying audio/video from a disc to the computer |
| Disk formatting | Preparing a storage device for first use |
| Disk defragmentation | Joining scattered (fragmented) file parts into contiguous blocks; makes larger regions of free space |
| Data compression | Encoding information in fewer bits than the original |
| Data encryption | Scrambling a message so that only authorised users can read it |

**Exam traps**
- "ROM is volatile" and "secondary memory is volatile" are false. Only RAM-type memory is volatile.
- Swapped definitions: "ROM is temporary and can be changed; RAM is permanent and read-only" are **both false**.
- "Cache is secondary storage" is false. Cache is primary.
- "Defragmentation makes contiguous files fragmented" is false (it does the opposite).
- In the hierarchy, cost and speed move together; access time moves the opposite way.

**How NTA asks it:** assertion–reason ("ROM is non-volatile" + "ROM keeps contents without power" → both true, R explains A; "RAM is volatile" + "RAM does not need continuous power" → A true, R false); fill a paragraph (cache, flash, ROM, virtual memory, RAM); sequence by access time (Registers, Cache, RAM, HDD, Tape); "Which are primary memory?" (ROM, RAM, cache; not HDD, SSD).

### 4. Data units and storage calculations

**Smallest to largest:** bit → nibble (4 bits) → byte (8 bits) → KB → MB → GB → TB → PB → EB → ZB → YB.

| Unit | Binary value (used in most NTA keys) | Decimal (SI) value |
|---|---|---|
| 1 byte | 8 bits | 8 bits |
| 1 KB | 2¹⁰ = 1024 bytes | 10³ bytes |
| 1 MB | 2²⁰ bytes = 1024 KB | 10⁶ bytes |
| 1 GB | 2³⁰ bytes = 1024 MB | 10⁹ bytes |
| 1 TB | 2⁴⁰ bytes = 1024 GB = 1024 × 1024 × 1024 KB | 10¹² bytes |
| 1 PB | 2⁵⁰ bytes = 1024 TB | 10¹⁵ bytes |

- **Bit** = binary digit, the smallest unit a computer processes. One **byte** stores one character.
- **One billion characters ≈ 1 GB.**
- In 2¹⁰ bytes = 1 KB, the power P = 10.
- June 2026 asked the SI form: GB ↔ 10⁹, KB ↔ 10³, TB ↔ 10¹², MB ↔ 10⁶.

**Data hierarchy:** bit → byte → field → record → file → database.

**Time units (largest to smallest):** second > millisecond (10⁻³) > microsecond (10⁻⁶) > nanosecond (10⁻⁹) > picosecond (10⁻¹²).

**Calculation methods**

1. **Download/upload time.** Convert bytes to bits (× 8). Divide by the speed in bits per second.
   - Example: 90 MB at 20 Mbps → 90 × 8 = 720 Mb → 720 ÷ 20 = **36 s**.
   - Mistake to avoid: MB (megabyte) ≠ Mb (megabit).
2. **Storage for media.** Multiply the size per minute by the minutes. Divide by 1024 to go up one unit.
   - Example: 150 MB per minute × 90 minutes = 13,500 MB ÷ 1024 = **13.2 GB**.
3. **Number of files on a device.** Convert both to the same unit, then divide.
   - Example: 250 GB ÷ 4 MB = 250 × 1024 ÷ 4 = **64,000 files**.
4. **Comparing sizes.** Convert to one unit (e.g. 2 KB = 2048 bytes < 2049 bytes).
5. **Total of many tracks.** Add the minutes first, then multiply by MB per minute.
6. **Minimum bits for a number.** Find the smallest b with 2ᵇ > largest value. Any 3-digit decimal number (max 999) needs **10 bits** (2¹⁰ = 1024).

**How NTA asks it:** order units (bit, nibble, byte, KB, MB, GB, TB); match value questions (bits in a byte = 8; minutes to upload a file; denary value of a binary number); "smallest capacity" single choice; storage-word problems with 1K = 1024.

### 5. Number systems

| System | Base | Digits |
|---|---|---|
| Binary | 2 | 0, 1 (computers use binary) |
| Octal | 8 | 0–7 |
| Decimal | 10 | 0–9 |
| Hexadecimal | 16 | 0–9, A–F (A = 10, B = 11, C = 12, D = 13, E = 14, F = 15) |

**Place values to memorise**

| Base | Integer places (… , 3rd, 2nd, 1st) | Fraction places (1st, 2nd) |
|---|---|---|
| 2 | 1024, 512, 256, 128, 64, 32, 16, 8, 4, 2, 1 | 0.5, 0.25, 0.125, 0.0625 |
| 3 | 81, 27, 9, 3, 1 | 1/3, 1/9 |
| 4 | 256, 64, 16, 4, 1 | 0.25, 0.0625 |
| 5 | 625, 125, 25, 5, 1 | 0.2 |
| 6 | 216, 36, 6, 1 | 1/6 |
| 7 | 343, 49, 7, 1 | 1/7 |
| 8 | 512, 64, 8, 1 | 0.125 |
| 16 | 4096, 256, 16, 1 | 0.0625 |

**Methods**
1. **Any base → decimal:** multiply each digit by its place value and add. (4A2F)₁₆ = 4×4096 + 10×256 + 2×16 + 15 = 18,991.
2. **Decimal → any base (integer part):** divide by the base again and again. Read the remainders from bottom to top. 100 → base 6: 100 ÷ 6 = 16 r 4; 16 ÷ 6 = 2 r 4; 2 ÷ 6 = 0 r 2 → **(244)₆**.
3. **Decimal fraction → binary:** multiply the fraction by 2 again and again. Read the integer parts from top to bottom. 0.625 → 1.25 (1) → 0.5 (0) → 1.0 (1) → **.101**. So 67.625 = **1000011.101**.
4. **Binary ↔ octal:** group 3 bits from the point. **Binary ↔ hex:** group 4 bits. **Binary ↔ base 4:** group 2 bits. (AD)₁₆ = 1010 1101₂ = 10 101 101₂ = (255)₈ = 173₁₀.
5. **Addition in a base:** convert to decimal, add, convert back. Hex B + C = 11 + 12 = 23 = 1×16 + 7 = **(17)₁₆**. (144)₈ + (175)₈ = 100 + 125 = 225 = **(341)₈**.

**Common binary values:** 6 = 110; 17 = 10001; 23 = 10111; 25 = 11001; 35 = 100011; 48 = 110000; 51 = 110011; 65 = 1000001; 001111 = 15.

**Common fractions:** binary .1 = 0.5, .01 = 0.25, .11 = 0.75, .101 = 0.625, .1011 = 0.6875; octal .2 = 0.25, .4 = 0.5; hex .6 = 0.375, .8 = 0.5, .C = 0.75; base-4 .2 = 0.5.

**Worked pattern: descending order of mixed bases (the hard recurring item).** Order A (2301)₄, B (10110010.1)₂, C (262)₈, D (B1.C)₁₆.
1. A = 2×64 + 3×16 + 0×4 + 1 = 177.
2. B = 128 + 32 + 16 + 2 + 0.5 = 178.5.
3. C = 2×64 + 6×8 + 2 = 178.
4. D = 11×16 + 1 + 0.75 = 177.75.
5. Descending: **B, C, D, A**. NTA sets values within 1 or 2 of each other, so convert every number fully, including the fraction.

**Worked pattern: "which numbers equal (X)₁₆?"** (19)₁₆ = 25. (11001)₂ = 25 ✓; (201)₃ = 19 ✗; (121)₄ = 25 ✓; (101)₅ = 26 ✗; (25)₁₀ ✓. Check every option; one option is usually off by 1 or 2.

**Comparing the same digits in different bases.** (1111)₂ < (1111)₈ < (1111)₁₀ < (1111)₁₆. The smaller the base, the smaller the value. Decimal 11 is **smaller** than hex 11 (= 17).

**Signed numbers (pre-2017 only)**
- **Sign-magnitude:** first bit is the sign (1 = negative), rest is the magnitude. −19 (8-bit) = 1 0010011 = **10010011**.
- **1's complement:** invert every bit.
- **2's complement:** invert every bit, then add 1. −15: 00001111 → 11110000 → **11110001**.
- The 2011 unofficial key gave 11101101 for −19 in sign-magnitude. That is the 2's-complement form, so the key looks wrong; the sign-magnitude answer is 10010011.

**Exam traps:** do not drop the fractional part; read remainders bottom-up; read fraction digits top-down; (111011.101)₂ = 59.625, not 58.625.

**How NTA asks it:** sequence (descending order of four bases, now with fractions); statement pairs ("(D6C1)₁₆ = (54977)₁₀"); multi-select ("which equal (AD)₁₆?"); single choice (binary of a decimal; sum in base 8 or 16).

### 6. Computer generations, types and history

| Generation | Period (approx.) | Key technology | Other features / examples |
|---|---|---|---|
| First | 1940–1956 | **Vacuum tubes** | Machine language; huge, hot. ENIAC, EDVAC, UNIVAC I, IBM 701 |
| Second | 1956–1963 | **Transistors** | Assembly language; FORTRAN, COBOL. IBM 1401 |
| Third | 1964–1971 | **Integrated circuits (IC)** | Keyboards, monitors, operating systems, multiprogramming. IBM System/360 |
| Fourth | 1971–present | **Microprocessor (VLSI)** | Personal computers. Intel 4004 (1971), IBM PC (1981) |
| Fifth | Present and future | AI, ULSI, parallel processing | Natural language, quantum computing |

- A June 2024 item on the third generation was **dropped** because an option said "Integrated Current" (typo) and another said "Macroprocessor" (bait spelling).

**Classes by processing power (decreasing):** Supercomputer > Mainframe > Minicomputer > Microcomputer.

| Class | Example | Note |
|---|---|---|
| Supercomputer | CRAY-1; India: PARAM (C-DAC; PARAM 8000, 1991), PARAM Rudra (2024), AIRAWAT (AI) | Fastest |
| Mainframe | IBM S/390, IBM z-series | Many users at once (multi-user OS); **larger** internal memory than desktops |
| Minicomputer | DEC PDP-11 | Mid-size |
| Microcomputer | IBM PC, desktop, laptop | Personal use |

**Ascending physical size (Dec 2025):** Tablet < Notebook (laptop) < Desktop < Minicomputer. A laptop is portable because all its parts are in one unit.

**Chronology of computing**

| Year | Milestone |
|---|---|
| 1642 | Pascaline, mechanical adding machine (Blaise Pascal) |
| 1837 | Analytical Engine designed (Charles Babbage, "father of the computer"); Ada Lovelace: first programmer |
| 1937–44 | Harvard Mark I (Howard Aiken, IBM) |
| 1945–46 | **ENIAC**, University of Pennsylvania (Eckert and Mauchly). Expansion: Electronic Numerical Integrator and Computer (the 2023 NTA option said "…Integrator And Calculator"; pick the option that starts "Electronic Numerical Integrator") |
| 1947 | Transistor (Bell Labs) |
| 1951 | **UNIVAC I** (Universal Automatic Computer), first US commercial computer |
| 1952 | IBM 701 |
| 1953 | IBM 650 (announced) |
| 1958–59 | Integrated circuit (Jack Kilby; Robert Noyce) |
| 1964 | IBM System/360; Engelbart's mouse (1960s) |
| 1969 | ARPANET |
| 1971 | Intel 4004 microprocessor; first e-mail (Ray Tomlinson) |
| 1981 | IBM PC |
| 1989–90 | WWW proposed by Tim Berners-Lee at CERN; first browser "WorldWideWeb" |

**How NTA asks it:** match generation ↔ technology; sequence of technologies (vacuum tubes, transistors, IC, microprocessor); match machine ↔ year (Mark I 1937–44, UNIVAC I 1951, IBM 701 1952, IBM 650 1953); order by processing power or size.

### 7. Software, operating systems and programming

**Hardware vs software.** Software is a set of programs that makes the hardware do tasks. A computer virus is software.

**System software vs application software**

| System software (runs the computer) | Application software (does user tasks) |
|---|---|
| Operating system (Windows, Linux, UNIX, macOS, MS-DOS, **Android, iOS**) | Word processor (MS Word), spreadsheet (MS Excel), database (MS Access), presentation (PowerPoint) |
| Language translators: compiler, interpreter, assembler | Photo editing (Adobe Photoshop), DTP, multimedia |
| Linker, loader (bootstrap loader) | Web browser, e-mail client (Outlook), media player |
| Device drivers (e.g. printer driver), OS kernel | Games (Solitaire), Tally, MATLAB (NTA key) |
| Utility programs (antivirus, disk defragmenter, backup) | |

- A June 2020 key accepted **both** "Application software" and "Editor" as NOT system software.
- Android, iOS and Windows 11 are operating systems, so they are **not** application software.

**Translators and the programming sequence**

| Program | Function |
|---|---|
| Compiler | Translates the **whole** high-level program into machine (object) code before it runs |
| Interpreter | Translates and runs a high-level program **one statement at a time** |
| Assembler | Converts assembly language into machine code |
| Linker | Joins object modules and libraries into one executable |
| Loader | Places the machine-code program into main memory so that it can run |

**Programming sequence:** Editing → Compilation → Linking → (Loading) → Execution.

**Waterfall model of software development:** Requirement analysis → System design → Coding → Testing → Maintenance.

**Languages**

| Level | Examples | Note |
|---|---|---|
| Machine language | Binary 0/1 | Low-level, fastest, machine-dependent, **not portable** |
| Assembly language | Mnemonics (ADD, MOV) | Low-level |
| High-level | FORTRAN (first, scientific), COBOL (business), BASIC, Pascal, **C**, C++, Java, Python | Portable. **C is high-level** (sometimes called middle-level), not low-level. |
| Query language | SQL (Structured Query Language) | High-level (4GL), **not** low-level |
| Scripting | Visual Basic/VBScript, JavaScript, Python, PHP | Interpreted scripts |
| Markup (not programming) | HTML, XML | HTML creates web pages |

- **Not programming languages:** Microsoft Office, Oracle (DBMS), MATLAB (NTA key). MathWorks calls MATLAB a **programming and numeric computing platform**, so "not a programming language" is only the NTA key.
- **SQL Server** is Microsoft's database server, not a "local network server". **MySQL** is an open-source database.
- **Algorithm:** a finite set of steps that solves a problem. Programmers implement algorithms in programming languages.
- **Data structures:** linear = array, stack (LIFO), queue (FIFO), linked list. Non-linear = tree (binary tree), graph.

**Operating system functions:** process management, memory management, file management, device (I/O) management, security, and a user interface. Spell-checking is **not** an OS function.

**Types of operating system**

| Type | Meaning / example |
|---|---|
| Batch processing | Jobs grouped and run one after another without user interaction (earliest) |
| Single-user, single-tasking | One user, one program at a time: MS-DOS |
| Multiprogramming | Interleaved execution of many jobs by the same CPU |
| Multitasking / time-sharing | Many tasks share CPU time |
| Multiprocessing | Two or more CPUs |
| Multi-user | UNIX, mainframe OS |
| Real-time | Responds within fixed time (aircraft, industrial control) |
| Mobile | Android (based on Linux), iOS |

- **NTA chronology key (Jan 2025):** Batch processing → Single-user single-tasking → Multiprocessing → Real-time. This is the NTA key only; it conflicts with history (MS-DOS, 1981, came after the multiprocessing and real-time systems of the 1960s).
- **The first program loaded during booting** is the bootstrap loader, **not** a utility program. The BIOS is firmware that runs the bootstrap loader; they are not the same thing.
- **Match (June 2025):** UNIX → multi-user; MS-DOS → single-user; Android → mobile device; utility programs → system maintenance.
- **OS names:** IBM AIX and Sun Solaris are UNIX operating systems. **Kali Linux** is a Linux distribution (for security testing). Fedora and Ubuntu are Linux distributions. COS = smart-card operating system. **Firefox and Chrome are browsers, not OS.** Google is a company/search engine, not an OS. Windows **Surface** is made by **Microsoft**, not Intel. macOS does not run "on Linux".

**User interfaces**

| CLI (Command Line Interface) | GUI (Graphical User Interface) |
|---|---|
| User types commands; must learn a list of commands (MS-DOS) | Uses **WIMP**: Windows, Icons, Menus, Pointer (Windows 11, macOS) |
| Uses little memory | Uses more memory and processing resources |

- **Window:** area of the screen that shows information for one program. **Icon:** small picture for a file, folder or program. **Menu:** list of options. **Pointer:** selects menu options and icons, opens and closes windows.
- **Post-WIMP** interfaces (phones, tablets) use touchscreen gestures: tap, pinch, rotate, swipe.
- **Desktop management features:** create shortcuts, rename folders, adjust icon size. (Videoconferencing and auto-shapes are not.)

**Software licensing**

| Type | Meaning | Examples |
|---|---|---|
| Proprietary (closed source) | Owner keeps the source code; user buys a licence | MS Windows, MS Office, Internet Explorer, Adobe Photoshop |
| Open source | Distributed **with source code**; anyone may use, modify and share | Linux, Fedora, Android (AOSP), Mozilla Firefox, OpenOffice/LibreOffice, Apache HTTP Server, MySQL |
| Freeware | Free to use, but closed source | Adobe Acrobat Reader |
| Shareware | Free **trial** before buying; copyright applies; often limited features | Trial versions |
| Firmware | Software stored in hardware | BIOS |
| Malware | Harmful software | Virus, worm, trojan |

- The **right to use** software is a **licence**, not copyright.
- Open-source digital platforms named in keys: DIKSHA (built on Sunbird), Aadhaar, CoWIN, MySQL. NTA's Dec 2022 key also counted Google Earth; that is doubtful because Google Earth is proprietary freeware. Adobe Reader is not open source.

**ICT vs IT.** IT (Information Technology) is "the study, design, development, implementation, support or management of computer-based information systems, particularly software and hardware". ICT (Information and Communication Technology) adds telecommunication: the **convergence** of audio-visual, telephone and computer networks through one cabling system. ICT is broader, so "ICT is a subset of IT" is false. ICT does not mean "Indian Classical Technology".

**Exam traps:** "Software is loaded into secondary storage from RAM" (reversed, false); "Machine language is highly portable" (false); "C/SQL is low-level" (false); "Bootstrap loader is entertainment software" (false: system software); "MS-Word saves in .doc" (NTA accepted as true in 2025; .docx is the default since Office 2007).

**How NTA asks it:** pick system software (compiler, interpreter, linker, assembler) from 5 items; pick application software (spreadsheet, word processor, database); match translator ↔ function; sequence (edit, compile, link, execute); "Choose the WRONG statements" on languages and OS names.

### 8. Office software: Word, Excel, PowerPoint

**MS Word features:** Find and Replace, Spell check and Thesaurus, Page orientation, **Mail merge** (combines a fixed letter with a data source of names and addresses to send the same letter to many people). **Not Word features:** automatic recalculation (spreadsheet), slide transitions (PowerPoint). Word 2007+ file extension: **.docx** (older: .doc).

**PowerPoint:** a **master slide** sets the common design. **Hyperlinks** and **hotspots** let the user navigate between slides. Animations and slide numbers do not navigate.

**Task ↔ application:** combine video, audio, text, images → multimedia; poster for a school play → desktop publishing (DTP); income and expenses of a club → spreadsheet; remove red-eye → photo editing.

**Excel cell references**

| Reference | Type | When copied |
|---|---|---|
| E5 | Relative | Column and row both change |
| $E$5 | Absolute | Nothing changes |
| E$5 | Mixed | Row fixed, column changes |
| $E5 | Mixed | Column fixed, row changes |

**Copying a formula: method.**
1. Find the offset: columns moved and rows moved.
2. Add the offset to every part that has **no** $ in front of it.
3. Keep every part with a $ unchanged.

Example: C2 has `=A2*$B$1+A$1`. Copy to D5 (1 column right, 3 rows down). Result: `=B5*$B$1+B$1`.

**Fill handle:** select 4 and 8, then drag → 12, 16, 20 (the series continues the step of 4).

**Functions NTA uses**

| Function | Syntax | Note |
|---|---|---|
| SUMIF | `=SUMIF(range, criteria, sum_range)` | Condition range comes **first** |
| SUMIFS | `=SUMIFS(sum_range, range1, crit1, range2, crit2)` | Sum range comes **first** |
| COUNTIF | `=COUNTIF(range, criteria)` | One condition only |
| COUNTIFS | `=COUNTIFS(range1, crit1, range2, crit2)` | Many conditions; pair order does not matter; "UP" and "=UP" are the same |
| VLOOKUP | `=VLOOKUP(value, table, col_no, FALSE)` | Lock the table with $ (A$2:C$7) before you drag; FALSE = exact match |
| IF / AND / OR | `=IF(OR(AND(c1,c2),c3),"Yes","No")` | Nested IFs can give the same result |

**SUMIFS worked example.** B2:B5 = 10, 15, 12, 20 (classes); C2:C5 = 15000, 22500, 18000, 30000 (pay). `=SUMIFS(C2:C5, B2:B5, ">11", C2:C5, ">18000")` → rows with B > 11 **and** C > 18000: 22500 and 30000 → **52,500**. Note: ">18000" excludes 18000 itself.

**Error values**

| Error | Cause |
|---|---|
| ##### | Column too narrow to show the number |
| #VALUE! | Formula has text where a number is needed |
| #REF! | Reference to an invalid (deleted) cell |
| #DIV/0! | Division by zero or by an empty cell |
| #NAME? | Unknown function or name |
| #N/A | Value not available (lookup failed) |

An Excel **workbook** can contain many **worksheets**.

**How NTA asks it:** compute a SUMIF/SUMIFS value from a small table; choose the correct COUNTIFS/VLOOKUP formula; match reference ↔ type; match error ↔ cause; "Which features are in MS Word?"

### 9. File formats and extensions

| Category | Formats |
|---|---|
| Image | JPEG/.jpg (Joint Photographic Experts Group; **lossy**, photos), PNG (Portable **Network** Graphics; lossless), GIF (Graphics Interchange Format; 256 colours; supports animation), BMP (bitmap), TIFF (Tagged Image File Format), SVG (vector) |
| Audio only | MP3 (MPEG-1 Audio Layer 3), WAV (Waveform Audio), WMA (Windows Media Audio), MIDI (Musical Instrument Digital **Interface**: stores instructions, not recorded sound), AAC |
| Video | MP4 (MPEG-4), AVI (Audio Video Interleave), WMV (Windows Media Video), MOV, MKV |
| Moving images | .mp4 and .gif |
| Documents | .txt, .doc/.docx, .pdf (Portable Document Format), .rtf, .csv (Comma-Separated Values), .xlsx, .pptx |
| Database | .accdb (MS Access) |
| Web page | .html/.htm |
| Compressed | .zip, .rar, .7z |

- **GUI and .wav are not image formats.**
- **RGB** = Red, Green, Blue (colours of light used by screens and video). CMYK is used in printing.
- A Dec 2023 key accepted "PDF is a generic image file" as true. PDF is really a document format that can hold images; follow the key only if both statements are otherwise clearly true.

**How NTA asks it:** "NOT a valid image format" (.wav); "contains only sound" (MIDI, WMA); match extension ↔ file type (.ZIP compressed, .JPG image, .ACCDB Access, .HTML web page).

### 10. Abbreviations master list

Learn the exact words. NTA's wrong options change **one word** (shown in the trap column).

| Abbreviation | Correct expansion | NTA trap (wrong) |
|---|---|---|
| ALU | Arithmetic Logic Unit | Alternating Logic Unit |
| ARPANET | Advanced Research Projects Agency Network | Advanced Resource / American Research |
| ASCII | American Standard Code for Information Interchange | …for Intelligent Information |
| AVI | Audio Video Interleave | |
| BIOS | Basic Input/Output System | |
| bit | binary digit | binary information term |
| BLOG | weB LOG | |
| CAD | Computer-Aided Design | Computer Algorithm of Design |
| CAPTCHA | Completely Automated Public Turing test to tell Computers and Humans Apart | |
| CD-ROM | **Compact Disc** Read Only Memory | Computer Disk / Compressed Disk |
| CPU | Central Processing Unit | |
| CRT | Cathode Ray Tube | |
| CSS | Cascading Style Sheets | |
| CSV | Comma-Separated Values | |
| DNS | Domain Name System | Dynamic / Distributed Name System |
| DVD | Digital Versatile Disc | Digital Vector / Volume Disc |
| ENIAC | Electronic Numerical Integrator and Computer | |
| FAT | File Allocation Table | |
| FTP | File Transfer Protocol | File Transfer Procedure |
| GIF | Graphics Interchange Format | Graphics Interchange File |
| GIS | Geographic Information System | |
| GPS | Global Positioning System | |
| GSM | Global System for Mobile communications | global sequence of mechanics |
| GUI | Graphical User Interface | General User Interface |
| HTML | HyperText Markup Language | Manipulation Language |
| HTTP | HyperText Transfer Protocol | Transmission / Transit / policy |
| IC | Integrated Circuit | Integrated Current |
| ICT | Information and Communication Technology | Indian Classical Technology |
| IMAP | Internet Message Access Protocol | Integrated Mail Access Protocol |
| IP | Internet Protocol | |
| ISP | Internet Service Provider | Internet Software Provider |
| JPEG | Joint Photographic Experts Group | Joint Photographic Exchange General |
| LAN / MAN / WAN / PAN | Local / Metropolitan / Wide / Personal Area Network | |
| LED / OLED | Light-Emitting Diode / Organic LED | |
| MAC | Media Access Control | Medium Access Card |
| MICR | Magnetic Ink Character Recognition | |
| MIDI | Musical Instrument Digital Interface | …Digital Interchange |
| MIME / S/MIME | (Secure/) Multipurpose Internet Mail Extensions | Simple / Multimedia |
| MPEG | Moving Picture Experts Group | |
| OCR / OMR | Optical Character / Mark Recognition | |
| PDF | Portable Document Format | |
| PNG | Portable Network Graphics | Portable Nested Graphics |
| POP3 | Post Office Protocol version 3 | |
| POST | Power-On Self-Test | |
| PSTN | Public Switched Telephone Network | |
| RAM / ROM | Random Access Memory / Read Only Memory | Rapid Access Memory |
| RFID | Radio Frequency Identification | Rapid Frequency Identification |
| RGB | Red, Green, Blue | Red, Grey, Blue |
| SDN | Software-Defined Networking | System of Digital Network |
| SIM | Subscriber Identity Module | |
| SMS | Short Message **Service** | Short Message Storage |
| SMTP | Simple Mail Transfer **Protocol** | Simple Mail Transfer Plan |
| SoC | System on Chip | Sequence of Choice |
| SQL | Structured Query Language | |
| SSD / HDD | Solid State Drive / Hard Disk Drive | |
| TCP/IP | Transmission Control Protocol / Internet Protocol | |
| UPS | Uninterruptible Power **Supply** | Uninterruptible Power Software |
| URL | Uniform Resource Locator | |
| USB | Universal Serial Bus | Universal Security Block |
| VLC | Visible Light Communication | |
| VoIP | Voice over Internet Protocol | Voice over Intranet Protocol |
| VPN | Virtual Private Network | Virtual Public Network |
| WIMP | Windows, Icons, Menus, Pointer | |
| WWW | World Wide Web | |

Education and governance abbreviations are in the last two topics (NMEICT, CIET, CLASS, SWAYAM, NDLI, NAD, ABC, APAAR, UMANG, BHIM, GeM, CSC, CERT-In, PKI).

**Other one-line terms:** HyperCat = open JSON-based catalogue format for IoT resources. CISCO = networking company. Micron = unit of **length** (10⁻⁶ m), not weight. Pixel = picture element; camera resolution is in megapixels. PDA = Personal Digital Assistant, a small mobile computing device. Hypervisor = software, firmware or hardware that creates and runs virtual machines.

**How NTA asks it:** "Which pair is incorrectly matched?" (one near-miss expansion); "Choose the WRONG statements" (2 of 4 near-miss expansions); assertion–reason on VoIP; direct "X stands for".

### 11. Cyber security and malware

**Goals of security (CIA triad + 2)**

| Aspect | Meaning |
|---|---|
| Confidentiality | Only authorised people can **read** the data |
| **Integrity** | Data is **not altered** by any unauthorised person |
| Availability | Data and systems are there when users need them |
| Authentication | Proves the identity of a user (password, OTP, biometrics) |
| Non-repudiation | Sender cannot deny sending (digital signature) |

**Malware (malicious software): types**

| Malware | Key feature |
|---|---|
| Virus | Inserts copies of itself into other programs or documents; self-replicates; corrupts or deletes files; slows the computer |
| Worm | Self-replicates and spreads over a network **without** a host program |
| Trojan horse | Looks harmless or useful, but is malicious; does not self-replicate |
| Ransomware | Encrypts/locks files and demands payment to unlock (WannaCry, 2017) |
| Spyware | Secretly gathers user data |
| Keylogger | Records each key press to capture passwords (a type of spyware) |
| Adware | Shows unwanted adverts |
| Rootkit | Hides deep in the system and gives hidden control |
| Logic bomb | Runs when a set **condition** occurs |
| Time bomb | Runs when a set **date/time** occurs |
| Trapdoor (backdoor) | Secret code that allows quick unauthorised access later |
| Polymorphic virus | Makes changing but operationally equivalent copies of itself (to escape antivirus) |
| Macro virus | Written in the macro language of an application (e.g. Word); its instructions are **interpreted** rather than executed |
| Botnet | Network of infected computers controlled by an attacker |

**Attacks and threats**

| Attack | Key feature |
|---|---|
| **Phishing** | Attacker sends **legitimate-looking e-mails** (or messages) to trick users into giving personal details |
| Spear phishing / smishing / vishing | Targeted phishing / by SMS / by voice call |
| **Pharming** | **Malicious code** installed on the user's computer or a web server (or corrupted DNS) **redirects** a user who types a genuine address to a fake website |
| Spoofing | Faking an identity (e-mail address, IP address, website) |
| Hacking | Gaining unauthorised access to a computer. The person is a **hacker**. |
| Spam | Unsolicited bulk e-mail sent to many recipients (e.g. a mailing list) |
| DoS (Denial of Service) | Floods a server with many requests at once so that it crashes |
| DDoS | DoS from many computers (a botnet) |
| Man-in-the-middle | Attacker secretly intercepts communication |
| Social engineering | Tricking people (not machines) into giving information |

**Pegasus** is **spyware** (NSO Group, Israel), not ransomware. It can infect phones with "zero-click" attacks.

**Defences**

| Defence | Key feature |
|---|---|
| **Firewall** | Hardware **or** software between a computer/network and an external network. Filters incoming and outgoing traffic by user rules. Can block websites. Does **not** stop all malicious traffic and does **not** back up data. |
| Antivirus | Detects and removes malware |
| Encryption | Encodes/scrambles data for transmission (plaintext → ciphertext). Decryption reverses it. |
| Hashing | One-way function that turns a password into a fixed-length string; cannot be reversed. Websites store password hashes. |
| Salting | Adds random data to a password before hashing |
| Digital signature | Proves the sender and the integrity of a message |
| Digital certificate | Issued by a Certifying Authority; binds a public key to an identity; uses a public key and private key pair |
| PKI (Public Key Infrastructure) | System of keys, certificates and CAs: **digital security infrastructure**. In India the Controller of Certifying Authorities (CCA) runs it under the IT Act, 2000. |
| CAPTCHA ("I'm not a robot") | A **security** check; a reverse **Turing test** to tell humans from bots |
| Two-factor authentication, OTP, biometrics | Stronger authentication |
| Watermarking, data hiding (steganography) | Protect or hide information |
| VPN, HTTPS (SSL/TLS) | Encrypted connections |

- **Information retrieval** is **not** a security technique.
- **Cookies** are small text files a website stores on the user's computer. They remember preferences, logins and cart items, and **track browsing**. They are not a virus, not spyware by definition, and not used only for advertising.
- **Wi-Fi** networks are less secure than wired networks.
- Networks let viruses spread between computers.

**Indian bodies and laws**

| Item | Fact |
|---|---|
| IT Act, 2000 | India's cyber law; amended 2008; gives legal status to e-records and digital signatures |
| CERT-In (Indian Computer Emergency Response Team) | Set up 2004 under MeitY; national agency for cyber-security incidents |
| I4C | Indian Cyber Crime Coordination Centre (Ministry of Home Affairs); helpline **1930**; portal cybercrime.gov.in |
| DPDP Act, 2023 | Digital Personal Data Protection Act; the **DPDP Rules, 2025** were notified on 13–14 November 2025, and the Data Protection Board of India was set up |
| Budapest Convention (Council of Europe, 2001) | First international treaty on cybercrime. **India is not a signatory.** |
| UN Convention against Cybercrime | Adopted by the UN General Assembly on 24 December 2024; opened for signature in **Hanoi** on 25 October 2025; **India signed on 25 September 2026** at UNGA-81 (S. Jaishankar) (check before the exam) |

**Exam traps:** phishing ↔ pharming swap (phishing = fake **e-mail**; pharming = **redirect** by malicious code); "Firewall is a security risk" (no: hacking, phishing and pharming are risks); "Firewalls are hardware only" (false); "Pegasus is ransomware" (false).

**How NTA asks it:** match threat ↔ description (phishing, pharming, spyware/keylogger, virus, ransomware); single choice "software that locks files and demands money" (ransomware), "looks harmless but is malicious" (Trojan); "Which aspect ensures data is not altered?" (Integrity); statements on firewalls or cookies.

### 12. Emerging technology terms

| Term | What NTA tests |
|---|---|
| Artificial Intelligence (AI) | Branches: machine learning, deep learning, computer vision, natural language processing, robotics, expert systems. AI can analyse uncertain information and is used in **e-mail spam filters**. (A 2020 key excluded "Text" from AI.) |
| Turing test | Alan Turing (1950); tests whether a machine can act like a human. CAPTCHA is a variation. |
| Generative AI tools | ChatGPT (OpenAI, 2022), Gemini, Copilot; **Quillbot** = AI-based paraphrasing tool |
| GIS (Geographic Information System) | Computer tool to capture, store, analyse and display data about places on the Earth's surface. This is GIS, **not** AI. |
| GPS | Satellites send signals; the receiver in a car **receives** them and works out its position. The car does not send signals to the satellite. |
| Quantum computing | Uses principles of quantum physics; unit of information = **qubit**. It does not emit fatal radiation. |
| IoT (Internet of Things) | Term first used by **Kevin Ashton (1999)** for supply chains with **RFID** tags. Sensors: **gyroscope** (motion/orientation), accelerometer. |
| RFID | Radio tags read without contact; **FASTag** (toll payment) uses RFID |
| VLC / Li-Fi | Visible Light Communication: data sent by light |
| Bluetooth | Short-range wireless (PAN), 2.4 **GHz** band (not MHz); best for devices within a few metres (NTA: under 30 m) when speed is not critical |
| Virtual reality (VR) | Gives an immersive, **participatory experience** |
| Smart wearables | Watches, glasses, activity monitors enriched with technology; becoming part of daily life |
| Blockchain | Distributed ledger; linked with Web 3.0 |
| Cloud computing | See the Internet topic |
| 5G | Launched in India on 1 October 2022 |

**Short-range technologies (Dec 2022 key):** CCTV, RFID and WLAN.

**How NTA asks it:** "Choose the RIGHT statements" mixing true facts (Ashton and IoT, VLC, HyperCat, gyroscope) with false expansions (SDN, SoC, GSM) and wrong units (Bluetooth 2.4 MHz).

---

## Internet, intranet, e-mail and conferencing

### 13. Internet

**Definition.** The Internet is a worldwide public **network of interconnected networks**. All computers use **TCP/IP** to connect to it. Each computer on it is identified by an **IP address**.

**History**

| Year | Event |
|---|---|
| 1969 | **ARPANET** (Advanced Research Projects Agency Network), US Department of Defense: early Internet work was for **military purposes** |
| 1971 | First e-mail; Ray Tomlinson chose the @ sign |
| 1983 | ARPANET moves to TCP/IP (1 January); DNS designed |
| 1986 | ERNET (Education and Research Network) in India |
| 1989–90 | WWW by **Tim Berners-Lee** at CERN; first browser "WorldWideWeb" (later Nexus) |
| 1993 | Mosaic, first popular graphical browser |
| 1995 | Public Internet in India by VSNL (15 August); first Indian mobile call (31 July, Kolkata) |

**Internet vs WWW.** The Internet is the network (hardware + protocols). The **WWW is a service** that runs on the Internet: linked web pages written in HTML, sent by HTTP and found by URL. E-mail, FTP and VoIP are other services.

**To put web pages on the WWW** you need an Internet connection, a web server (hosting) and a browser to view them.

**ISPs (Internet Service Providers)** sell Internet access, usually for a monthly fee: BSNL, MTNL, ERNET India, Airtel, Jio. "Infotech India Ltd." in a 2010 question was not an ISP.

**Broadband** is always on, can be wireless, and lets you use the landline phone while online. (Old dial-up blocked the phone.) Smartphones connect through Wi-Fi **or** mobile data, not only Wi-Fi.

#### 13a. Networks: types, topologies, devices

**By coverage (increasing):** PAN (Personal, a few metres, Bluetooth) < LAN (Local: room, building, campus) < MAN (Metropolitan: a city) < WAN (Wide: country or world; the Internet is the largest WAN).
- Internal communication within an institution uses a **LAN**.
- A January 2026 sequence on PAN, LAN, MAN, WAN was **dropped** because no option gave the correct order (PAN, LAN, MAN, WAN).

**LAN technologies:** Ethernet, Token Ring, FDDI.

**IEEE 802 standards**

| Standard | Network |
|---|---|
| 802.3 | **Ethernet** (wired LAN) |
| 802.11 | **Wi-Fi** (wireless LAN); Wi-Fi 6 = 802.11ax, **Wi-Fi 7 = 802.11be** (2024) |
| 802.15 | Wireless PAN (802.15.1 Bluetooth; 802.15.4 Zigbee) |
| 802.16 | WiMAX (wireless MAN) |
| 802.5 | Token Ring |
| 802.2 | Logical Link Control |

**Topologies:** bus, star, ring, mesh, tree, hybrid. "Chain" is **not** a topology.

**Network devices**

| Device | Function | OSI layer |
|---|---|---|
| NIC (Network Interface Card) | Connects a computer to a network; carries the **MAC (physical) address** | 2 |
| Hub | Joins computers; sends data to **all** ports | 1 |
| Switch | Joins computers; sends data only to the destination port (by MAC) | 2 |
| Bridge | Connects two network segments | 2 |
| Router | Sends packets between networks using **IP addresses** | 3 |
| Gateway | Connects networks that use different protocols | up to 7 |
| **Modem** (modulator–demodulator) | **Modulates/demodulates**: converts digital ↔ analog signals | 1 |
| Repeater | **Regenerates** (amplifies) a weak signal | 1 |
| Wireless access point | Connects wireless devices to a wired LAN | 2 |

- All of hub, bridge, router, gateway and modem are Internet/network hardware. **CPU, CD-RW and hard disk are not network devices.**
- **RJ45** is the Ethernet cable connector (a network component). **"DJ45" does not exist.** **MAC** is an address, not a device. (June 2026 key: DJ45 and MAC are "NOT used in a network".)
- **Most stable, fastest network:** connect devices to a **switch** with **optical fibre** cables (wired beats wireless; fibre beats coaxial).

**Transmission modes**

| Mode | Direction | Example |
|---|---|---|
| Simplex | One direction only | FM radio, TV broadcast, keyboard → computer |
| Half duplex | Both directions, **one at a time** | Walkie-talkie |
| Full duplex | Both directions **at the same time** | Landline telephone, mobile phone |
| Serial | One bit at a time over one channel | USB |
| Parallel | Many bits at the same time over several channels | Old printer cable |

**Switching.** Circuit switching sets up one fixed path (PSTN telephone). **Packet switching** (Internet) breaks a message into packets. Packets **may follow different routes and arrive at different times in a different order**. TCP puts them back in order.

#### 13b. Addressing

| | IPv4 | IPv6 | MAC address |
|---|---|---|---|
| Length | **32 bits** | **128 bits** (4 times as long as IPv4) | **48 bits** |
| Format | 4 decimal numbers 0–255 with dots: 172.16.254.1 | 8 groups of hex digits with colons | 6 pairs of hex digits: F8:FC:AE:7B:16:CE |
| Nature | Logical; software-oriented; static or **dynamic** (DHCP) | Same | Physical/hardware address; burnt into the NIC; **unique**; rarely changes; hardware-oriented |
| Role | Gives the **location** of a device on the Internet | Same | **Identifies** the device |

- MAC = **Media Access Control**. MAC address = hardware address = physical address. **IP address is the odd one out.**
- **Invalid IPv4 signs:** any number above 255 (300, 256), only 3 parts (10.0.25), dashes or colons instead of dots, "@".
- An IPv6 address is **4 times longer** (128 vs 32 bits). The **address space** is 2⁹⁶ times larger (2¹²⁸ ÷ 2³²).

#### 13c. Protocols and models

A **protocol** is a set of rules for communication in a network.

| Protocol | Function |
|---|---|
| TCP | Divides a file into packets and reassembles them; reliable |
| IP | Addresses and routes packets |
| UDP | Fast, connectionless transport |
| HTTP / HTTPS | Transfers web pages to the browser / secure version (TLS) |
| FTP | Transfers files |
| SMTP | **Sends** e-mail (client → server, server → server) |
| POP3 | **Downloads** e-mail from the server to one device |
| IMAP | Reads and organises mail that **stays on the server**; syncs many devices |
| DNS | Translates a domain name into an IP address |
| DHCP | **Automatically assigns** an IP address to a device that joins a network |
| Telnet / SSH | Remote login (SSH is secure) |
| ICMP | Error and test messages (ping) |
| VoIP | Voice calls over IP networks |

**OSI model (7 layers, bottom to top):** 1 Physical → 2 Data Link → 3 Network → 4 Transport → 5 Session → 6 Presentation → 7 Application. Memory aid: "Please Do Not Throw Sausage Pizza Away".

**TCP/IP model (4 layers):** Network access (link) → Internet (IP, ICMP, ARP) → Transport (TCP, UDP) → **Application (HTTP, FTP, SMTP, DNS, Telnet, POP3, IMAP, DHCP)**. UDP and ICMP are **not** application-layer protocols.

**Steps when you open a web page:** 1. Type the URL. 2. The browser asks DNS for the IP address. 3. The browser opens a TCP connection and sends an HTTP request. 4. The server sends an HTTP response with the page. 5. The browser renders the HTML.

#### 13d. The web: URL, domains, browsers, search engines

**URL (Uniform Resource Locator)** = the address of a web page or resource.
Order: **protocol → domain name of the host → path/file**.

`http://www.ncert.nic.in/textbook/textbook.htm`
- `http` = protocol
- `www.ncert.nic.in` = **domain name**
- `/textbook/textbook.htm` = path and file

**Domain levels:** in `www.education.gov.in`, `.in` = **country-code top-level domain (ccTLD)**; `gov` = second level; `education` and `www` = subdomains.

| Generic TLD | Use |
|---|---|
| .com | Commercial, for-profit businesses |
| .org | Non-profit organisations |
| .net | Network providers (now open) |
| .edu | Educational (mainly USA) |
| .gov | Government |

**Browser vs search engine vs others**

| Web browsers | Search engines | Not either |
|---|---|---|
| Google Chrome, Mozilla Firefox, Apple Safari, Microsoft **Edge**, Internet Explorer, Opera, WorldWideWeb (first) | Google, Microsoft **Bing**, Yahoo Search, DuckDuckGo, Baidu, AltaVista (old) | Windows (OS), Pinterest (social media), Outlook (e-mail client), WWW (Internet service) |

- **Chrome is a browser, not a search engine. Yahoo is a search engine/portal, not a browser.**
- Trap: "Edge is a search engine and Bing is a browser" (swapped, false).
- A search engine is a **software system** that searches information on the WWW.

**Web generations**

| Web 1.0 | Web 2.0 | Web 3.0 |
|---|---|---|
| Static, read-only, text-based pages | **Collaborative**, read-write, social; users create and share content (blogs, wikis, social networks) | **Semantic** ("intelligent") web; AI and **natural language processing**; **decentralised**; blockchain; puts data in users' hands |

"Centralisation is a core tenet of Web 3.0" is **false**.

**Social and collaborative web**

| Term | Meaning |
|---|---|
| Blog (weB LOG) | Personal online journal; posts in **reverse chronological** order; usually personal opinion; readers can comment. A blog is social media. |
| Wiki | Web pages that **anyone can create and edit** in a browser; structure set by content and users; usually objective (Wikipedia) |
| Podcast | A **series** of digital audio/video files released at regular intervals; users download or stream them; stored centrally |
| Tagging | Social bookmarking: marking a page or photo with descriptive text (tags) |
| Social networking site | Users add friends, post messages and update profiles (Facebook, X/Twitter, Instagram, LinkedIn) |
| Instant messaging | Real-time text chat: WhatsApp, Viber, Telegram, Google Talk (closed) |
| Streaming | Video **plays while it downloads**, so viewing starts sooner |
| Netiquette | Internet etiquette (ethical rules for online behaviour) |
| Webmercials | Commercial messages on the web |

**Social media launch order:** Facebook (2004) → YouTube (2005) → Twitter (2006; now X) → Instagram (2010) → TikTok (2016). **Khan Academy** is an education website, not social networking. Amazon and eBay are e-commerce; Gmail is e-mail.

**Music media chronology:** Gramophone → Radio → Audio cassette → CD → DVD.

**Cloud computing.** Computing resources (storage, servers, software) **accessed on demand over the Internet, like electricity from a utility**. An e-mail service is cloud computing.

| Model | Example |
|---|---|
| SaaS (Software as a Service) | Web e-mail (Gmail, Outlook.com, Yahoo Mail), Google Docs (online word processor). Users reach their data from any connected device and can customise the interface. |
| PaaS (Platform as a Service) | Google App Engine |
| IaaS (Infrastructure as a Service) | Amazon EC2 |

**Dropbox** is cloud storage, **not** an e-mail service. Other computing forms: distributed, grid, peer-to-peer (P2P).

**Society terms:** post-industrial society = **information society**; **Manuel Castells** coined **network society**; McLuhan: global village.

### 14. Intranet and extranet

| Network | Who can use it | Note |
|---|---|---|
| Internet | Everyone (public) | Network of interconnected networks |
| **Intranet** | Members of one organisation only (**private**) | Uses Internet protocols and technologies (TCP/IP, HTTP, browsers). Lets **employees share information with each other**. |
| Extranet | An intranet that **authorised outsiders** (partners, suppliers) can access | |
| VPN | Secure, encrypted link over a public network | |

Trap: "An intranet is a public network" is false.

### 15. E-mail

**Address:** `username@domain` (e.g. `ram@test.com`).

**Header fields**

| Field | Who sees it |
|---|---|
| To | Main recipients; everyone sees these addresses |
| Cc (carbon copy) | Extra recipients; everyone sees these addresses |
| **Bcc** (blind carbon copy) | Hidden recipients; nobody else sees these addresses |

**Rules for Bcc puzzles:**
1. A Bcc recipient sees the To and Cc addresses.
2. A Bcc recipient does not see other Bcc addresses.
3. To and Cc recipients do not know about any Bcc recipient.
Example: To = A, Cc = B, Bcc = C. C knows that A and B got the mail. A and B do not know about C.

**E-mail protocols:** SMTP sends; POP3 downloads (mail usually leaves the server; you can read offline); IMAP keeps mail on the server and syncs devices. With POP3/IMAP you only need to be connected to the server to send and receive, not to read or write. MIME allows attachments; S/MIME secures mail.

**How e-mail travels (sequence):**
1. The sender writes the message and clicks Send.
2. The message goes to the sender's ISP mail server, which checks the address.
3. The server routes the message over the Internet to the recipient's ISP mail server.
4. The message waits in the recipient's mailbox until the recipient logs on.
5. The message is retrieved to the recipient's computer and read.

**Deleting an e-mail permanently:**
1. Open the Inbox.
2. Select the check boxes of the e-mails.
3. Click Delete (the mail goes to Trash/Bin).
4. Click Empty Trash.
5. Confirm. The folder becomes empty.

**Other facts:** e-mail is **asynchronous** (sender and receiver need not be online at the same time). Spam = unsolicited bulk e-mail. E-mail clients: Outlook, Thunderbird. Webmail: Gmail, Yahoo Mail.

**How NTA asks it:** Bcc puzzle; sequence of mail stages; assertion–reason on asynchronous e-mail; protocol match (SMTP, POP3, IMAP, DNS, DHCP).

### 16. Audio and video conferencing

| Synchronous (real time; all online together) | Asynchronous (any time) |
|---|---|
| Video chat, virtual classrooms, audio conferencing, video/web conferencing, webinars, live chat, phone/VoIP calls | E-mail, wikis, blogs, discussion forums, recorded lectures, podcasts |

- **Audio conferencing:** voice only (telephone or VoIP).
- **Video conferencing:** voice and video in real time between places.
- **Web conferencing:** uses the Internet; many computers join; happens in real time; delegates **can** leave whenever they want.
- **Tools:** Zoom, Google Meet (a pure cloud-based video-conferencing service), Microsoft Teams, Cisco Webex, Jitsi. Skype was retired by Microsoft in May 2025.
- **Needs:** webcam, microphone, speakers/headset, broadband, software (codec).
- **Advantages:** saves travel time and cost, increases productivity, "going green" (less travel). **Disadvantages:** lack of personal contact; audio/video quality depends on the network (not always clear); time-zone and security issues.
- **Best way for a meeting between people in different places** (among VoIP, e-mail, voicemail, text): **VoIP** (real-time).

**VoIP (Voice over Internet Protocol):** makes voice calls over a broadband Internet connection instead of the ordinary telephone network (PSTN).

**Technical terms (mock pattern)**

| Term | Meaning |
|---|---|
| Latency | Time taken by data to travel from sender to receiver |
| Jitter | Variation in the delay of packets; makes sound choppy |
| Codec | Hardware or software that compresses and decompresses audio/video |
| Bandwidth | Maximum data a connection can carry per second |

**How NTA asks it:** "Which are synchronous?" (video chat, virtual classroom, audio conferencing); "true statements on web conferencing"; "advantages of video conferencing"; assertion–reason on VoIP.

---

## Digital initiatives in higher education

### 17. Bodies and platforms

| Initiative | Year | Run by | Purpose (NTA wording) |
|---|---|---|---|
| Krishi Darshan | 1967 | Doordarshan | TV programme for farmers |
| CLASS (Computer Literacy and Studies in Schools) | 1984 | MHRD/NCERT | Computer literacy in schools |
| CIET (Central Institute of Educational Technology) | 1984 | NCERT | Educational technology, media for schools |
| CEC (Consortium for Educational Communication) | 1993 | UGC (inter-university centre) | Educational TV; SWAYAM coordinator for UG courses |
| INFLIBNET (Information and Library Network) Centre | 1991 (autonomous 1996) | UGC; Gandhinagar | Library and research databases (see 17b) |
| Gyan Darshan | 2000 | IGNOU | Educational TV channel |
| NPTEL (National Programme on Technology Enhanced Learning) | 2003 | **IITs + IISc** | Engineering and science courses; SWAYAM coordinator |
| e-Gyankosh | 2005 | IGNOU | Repository of IGNOU study material |
| SAKSHAT | 2006 | MHRD | "**One Stop Education Portal**" |
| NMEICT (National Mission on Education through ICT) | 2009 | MHRD | Umbrella mission that funds most e-learning projects below |
| e-PG Pathshala | about 2014–15 | UGC/INFLIBNET (NMEICT) | E-content for **postgraduate** courses (not UG) |
| SWAYAM | 9 July 2017 | Ministry of Education | MOOCs (see 17a) |
| SWAYAM Prabha | 9 July 2017 | MoE; uplink BISAG-N | DTH educational TV channels (48 channels in 2026) (check before the exam) |
| DIKSHA | 5 Sept 2017 | NCERT | School teachers and students; built on open-source Sunbird; "One Nation, One Digital Platform" |
| NAD (National Academic Depository) | 2017 | MoE/UGC; now inside **DigiLocker** | **Online store of academic awards**: certificates, diplomas, degrees, mark sheets |
| NDLI (National Digital Library of India) | Opened to the nation 2018 | **IIT Kharagpur** (MoE, under NMEICT) | Single-window search for learning resources |
| PM eVidya | 17 May 2020 | MoE | Multi-mode access: DIKSHA, SWAYAM, SWAYAM Prabha, "one class, one TV channel" (12 → 200 channels), radio, podcasts, content for the disabled |
| ABC (Academic Bank of Credits) | 29 July 2021 | UGC; platform by Digital India Corporation | Stores, transfers and redeems credits; needs an APAAR ID |
| APAAR ID | 2023 | MoE | "One Nation, One Student ID": 12-digit lifelong academic ID, pushed to DigiLocker |
| SWAYAM Plus | 2024 | MoE; IIT Madras | Industry-linked, employability courses |
| ONOS (One Nation One Subscription) | 1 January 2025 | MoE; INFLIBNET | National access to international journals for government HEIs and R&D centres: 13,000+ journals from 30+ publishers (32 per PIB, July 2026) (check before the exam) |

**NMEICT projects (Digital India themes in education, Sept 2024 item)**

| Project | Purpose |
|---|---|
| Spoken Tutorial (IIT Bombay) | Learn free and open-source software by oneself |
| FOSSEE (IIT Bombay) | **Reduce dependency on proprietary software** in educational institutions |
| e-Yantra (IIT Bombay) | Education in **embedded systems and robotics** |
| e-Kalpa | Digital-learning environment for **design** |
| Virtual Labs (IIT Delhi lead) | Remote laboratory experiments |
| Talk to a Teacher (IIT Bombay coordinates) / A-VIEW (built by **Amrita University**, not IIT Bombay) | Live online classes |
| e-ShodhSindhu (INFLIBNET) | Consortium for **e-journals** (not robotics) |

Trap: "e-ShodhSindhu: embedded systems and robotics" is **incorrectly matched** (that is e-Yantra).

### 17a. SWAYAM in detail

- **Full form:** Study Webs of Active-Learning for Young Aspiring Minds. Launched 9 July 2017. Government of India MOOC platform, Ministry of Education.
- **Courses:** from **Class 9 to postgraduate**; free to study; a fee only for the optional **proctored exam** and certificate.
- **Four quadrants:** e-tutorial (video), e-content (text), self-assessment (quizzes), discussion forum. Quadrant 4 is sometimes called **"web resources"** (2023 question); know both names.
- **Credit transfer:** UGC (Credit Framework for Online Learning Courses through SWAYAM) Regulations, **2021** (notified 25 March 2021). A university may allow **up to 40%** of a programme's courses in a semester through SWAYAM (the 2016 regulations allowed **20%**). The credits go into the student's record and the **Academic Bank of Credits**.
- **National coordinators (10):** NPTEL (engineering), UGC (non-technical PG), CEC (UG), AICTE (self-paced and international), IGNOU (out-of-school, diploma), IIM Bangalore (management), NITTTR (teacher training), NCERT and NIOS (school), INI (Institutes of National Importance).
- **Scale (PIB, January 2026):** 4,400+ unique courses and about 5.8 crore enrolments (check before the exam).

### 17b. INFLIBNET services

| Service | Purpose |
|---|---|
| **Shodhganga** (2010) | Repository of **full-text PhD theses** submitted to Indian universities |
| **Shodhgangotri** | Repository of **synopses / research proposals** (not full theses) |
| ShodhShuddhi | Plagiarism-detection software for universities (DrillBit-Extreme since October 2023) |
| e-ShodhSindhu | E-journal consortium (now with ONOS) |
| IRINS | **Web-based Research Information Management** system for faculty profiles |
| Vidwan | Database of experts |
| N-LIST | E-resources for colleges |
| IndCat | Union catalogue of university libraries |

### 17c. E-resources and open licences

| E-resource | NTA description |
|---|---|
| e-Journals | Published on the web as well as in digital format |
| e-Books | Electronic books, delivered as a piece of software |
| e-Zines | Electronic magazines; articles stored on a file server like a magazine |
| CD-ROMs | Store a large volume of data |

**Creative Commons (OER) licences, most to least permissive (creativecommons.org order):** **CC BY** (attribution only: most permissive) → CC BY-SA (share alike) → CC BY-NC (non-commercial) → CC BY-NC-SA → CC BY-ND (no derivatives) → CC BY-NC-ND (most restrictive). Only the two ends are fixed; the middle licences have no official ranking. CC0 = public-domain dedication.

### 17d. Chronology to memorise

Krishi Darshan (1967) → CLASS/CIET (1984) → Gyan Darshan (2000) → NPTEL (2003) → e-Gyankosh (2005) → SAKSHAT (2006) → NMEICT (2009) → Shodhganga (2010) → e-PG Pathshala (about 2014–15) → SWAYAM, SWAYAM Prabha, DIKSHA (2017) → NDLI (2018) → PM eVidya (2020) → ABC (2021) → APAAR (2023) → SWAYAM Plus (2024) → ONOS (2025).

**NTA keys:** NPTEL, e-Gyankosh, e-PG Pathshala, SWAYAM, PM eVidya. Krishi Darshan, Gyan Darshan, SWAYAM Prabha, PM eVidya. Shodhganga, DIKSHA, NDL, ABC.

**Exam traps:** NDLI is at IIT **Kharagpur** (not INFLIBNET, not IIT Bombay); Shodhganga = theses, Shodhgangotri = synopses; e-PG Pathshala = PG; SWAYAM credits **can** be counted and stored in ABC; NAD (awards) vs NDL (library).

**How NTA asks it:** sequence by launch year; match initiative ↔ purpose (SAKSHAT, IRINS, UMANG, FOSSEE); single choice "online store of academic awards" (NAD); statement sets on Shodhganga/NDLI/NPTEL; assertion–reason on SWAYAM credits.

---

## ICT and governance

### 18. E-governance basics

**E-governance** = using ICT in government processes and functions to deliver services. It **increases** transparency, efficiency and accountability, and reduces corruption.

| Model | Example |
|---|---|
| G2C (Government to Citizen) | UMANG, DigiLocker, passport (online income-tax returns are usually classed as **C2G**; see J) |
| G2B (Government to Business) | **eBiz** portal, GeM |
| G2G (Government to Government) | e-Office, PFMS |
| G2E (Government to Employee) | Online HR and pay systems |

**ICT in citizen services:** access to public documents, online payments, certificates, grievance filing. (Better medical education is not a citizen service.)

**Common Service Centres (CSCs):** village-level access points where people use e-governance services (CSC 2.0 from 2015).

### 18a. Digital India

- Launched **1 July 2015** (MeitY). Expansion approved in August 2023.
- **Three vision areas:** (1) Digital infrastructure as a core utility to every citizen; (2) Governance and services on demand; (3) **Digital empowerment of citizens**.
- **Digital empowerment** includes: universal digital literacy; universally accessible digital resources; all documents and certificates on the cloud; resources in Indian languages; **collaborative digital platforms for participative governance**; **portability of all entitlements through the cloud**.
- **Nine pillars:** 1. Broadband highways; 2. Universal access to mobile connectivity; 3. Public Internet access programme (CSCs); 4. e-Governance: reforming government through technology; 5. e-Kranti: electronic delivery of services; 6. Information for all; 7. Electronics manufacturing; 8. IT for jobs; 9. Early harvest programmes.

### 18b. Platforms

| Platform | Year | Fact |
|---|---|---|
| NIC (National Informatics Centre) | 1976 | Government IT backbone |
| C-DAC | 1988 | PARAM supercomputers |
| Aadhaar | 2009 (Act 2016) | **12-digit** ID issued by **UIDAI** (not 16 digits, not NIC) |
| data.gov.in | 2012 | Open Government Data platform |
| **MyGov** | 26 July 2014 | Citizen participation in governance: ideas, suggestions, polls. (It is **not** a payment app and not the tax-filing portal.) |
| DigiLocker | 2015 | Citizens receive digital documents (driving licence, CBSE mark sheets) **directly from issuers**; hosts NAD and APAAR |
| GeM (Government e-Marketplace) | 9 Aug 2016 | Online purchase of goods and services by government departments |
| UPI / BHIM | 2016 / 30 Dec 2016 | NPCI; BHIM = Bharat Interface for Money, a **UPI** payment app |
| **UMANG** | Nov 2017 | Unified Mobile Application for New-age Governance: **single point of access to many government services** |
| CoWIN | 2021 | Vaccination platform (open-source based) |
| CERT-In, IT Act, DPDP Act | 2004, 2000, 2023 | See section 11 |
| PKI / CCA | IT Act 2000 | Digital security infrastructure for digital signatures |
| IndiaAI Mission | March 2024 | ₹10,371.92 crore over 5 years; GPU compute for start-ups and academia (check before the exam) |

PhonePe (not MyGov) was founded by former Flipkart executives. Income-tax returns are filed on the Income Tax e-filing portal, not MyGov.

**Exam traps:** "Decreasing transparency is an advantage of e-governance" (false); Aadhaar 12 digits by UIDAI; eBiz = G2B; UMANG = one app for all services; SWAYAM = learning platform.

**How NTA asks it:** match initiative ↔ purpose (UMANG, BHIM, eBiz, SWAYAM); statements on e-governance and CSCs; statements on MyGov; "Digital empowerment means …" (all four listed parts); PKI context (digital security).

### 19. General-knowledge oddities (one line each)

- First mobile service in India: the 2009 unofficial key says **BPL**; the first mobile call was made on 31 July 1995 in Kolkata on Modi Telstra's network. Treat the key as doubtful.
- Chandrayaan-1 was launched on 22 October 2008 from **Sriharikota**.
- An "Indian" matrimonial website: jeevansathi.com, bharatmatrimony.com, shaadi.com are Indian; a ".uk"-style site is not.
- IT services brands (Brand Finance 2026): **Accenture** first (8th year), **TCS** second, **Infosys** third. So "IBM was most valuable in 2022" was false (check before the exam).
- Assertion–reason with a weak reason (June 2020: "users take no steps for data security") was keyed "both true, R explains A". Expect NTA to accept broad social statements.

---

## Beyond past questions: standard lists

These items are not yet asked, but they sit in the same standard lists that NTA uses. Each block gives only the members that the notes above do not have.

### A. Networking: media, connectors, ports, protocols

| Medium | Key fact |
|---|---|
| Twisted pair (UTP, STP) | Guided; cheapest; Ethernet LANs (Cat 5e, Cat 6); RJ45 connector |
| Coaxial cable | Guided; cable TV, old Ethernet; **BNC** connector |
| Optical fibre | Guided; sends light; fastest; immune to electrical noise |
| Radio waves / microwaves / infrared | Unguided; microwaves and infrared need line of sight (TV remote = infrared) |

- **Connectors:** RJ11 = telephone line (RJ45 has 8 pins and is larger). HDMI = digital video **and** audio. VGA = older **analog** video. USB 2.0 = 480 Mbps; USB 3.0 = 5 Gbps; USB-C = reversible plug.
- **More IEEE 802 members:** 802.1 = bridging and VLANs; 802.4 = Token Bus; 802.11bb = Li-Fi (2023). Wi-Fi 4 = 802.11n; Wi-Fi 5 = 802.11ac.
- **Short range:** NFC (Near Field Communication) works at about 4 cm (tap-to-pay). Bluetooth: Ericsson, 1994; named after the Danish king Harald "Bluetooth". Li-Fi: Harald Haas (2011).

**Well-known ports:** FTP 20/21; SSH 22; Telnet 23; SMTP 25; DNS 53; DHCP 67/68; HTTP 80; POP3 110; IMAP 143; HTTPS 443.

**More protocols:** ARP finds the MAC address for an IP address (RARP does the reverse). NTP synchronises clocks. SNMP manages networks. SIP sets up VoIP and video calls. SSL/TLS encrypts HTTPS. IPsec secures VPNs.

**OSI data units:** Physical = bit; Data link = frame; Network = packet; Transport = segment; upper layers = data. ISO published the model in 1984.

### B. Network types, topologies and connections

| Item | Meaning |
|---|---|
| CAN (Campus Area Network) | Joins the LANs of one campus |
| SAN (Storage Area Network) | Dedicated high-speed network between servers and shared storage |
| NAS (Network-Attached Storage) | A storage **device** on a LAN, not a network |
| Bus topology | One backbone cable; a backbone break stops the network |
| Star topology | Central hub or switch; most common LAN; hub failure stops all |
| Ring topology | Data goes one way round the ring (token passing) |
| Mesh topology | Most reliable; n nodes need **n(n−1)/2** links (5 nodes = 10 links) |

**Connection types (slow to fast):** dial-up (56 kbps) → ISDN → DSL/ADSL → cable broadband → fibre (FTTH). A leased line is a dedicated, always-on line.

**Mobile generations:** 1G analog voice → 2G digital voice and SMS (GSM, CDMA; 2.5G = GPRS) → 3G mobile Internet, video calls → 4G all-IP (LTE) → 5G.

**IPv4 classes (first number):** A 1–126; B 128–191; C 192–223; D 224–239 (multicast); E 240–255 (experimental). 127.0.0.1 = loopback. Private ranges: 10.x.x.x, 172.16–31.x.x, 192.168.x.x.

### C. Internet bodies, web history, e-mail, conferencing

| Body | Role |
|---|---|
| ICANN (1998) | Coordinates domain names and IP addresses |
| W3C (1994) | Web standards; founded by Tim Berners-Lee |
| IETF | Internet protocols; publishes RFCs (Requests for Comments) |
| NIXI (2003) | National Internet Exchange of India; runs the .in registry |

- **Web languages:** HTML (Berners-Lee, 1991); JavaScript (Brendan Eich, Netscape, 1995; not Java); XML (data with user-made tags, W3C).
- **Browsers:** WorldWideWeb (1990) → Mosaic (1993) → Netscape Navigator (1994) → Internet Explorer (1995) → Firefox (2004) → Chrome (2008) → Edge (2015).
- **Search engines:** Archie (1990, first) → Yahoo! (1994) → AltaVista (1995) → Google (1998; Page and Brin) → Bing (2009).
- **Search operators:** AND narrows; OR widens; NOT excludes; "quotes" give an exact phrase; site: limits to one website.
- **E-mail:** Hotmail (1996) was co-founded by **Sabeer Bhatia**. Reply goes to the sender only. Reply All goes to the sender and all To and Cc recipients. Drafts = unsent; Outbox = waiting to send.
- **Conferencing:** H.323 and SIP are call-set-up standards. A webinar is interactive; a webcast is one-way.

### D. Security: AAA, encryption, malware, attacks, law

- **AAA:** Authentication (who are you?) → Authorisation (what may you do?) → Accounting (logs of what you did).
- **Authentication factors:** something you know (password), something you have (phone, card), something you are (fingerprint).

| Encryption type | Keys | Examples |
|---|---|---|
| Symmetric (secret key) | One shared key; fast | DES (old), AES (current standard) |
| Asymmetric (public key) | Public key encrypts; private key decrypts | RSA (Rivest, Shamir, Adleman, 1977); Diffie–Hellman (1976) |
| Hashing | No key; one-way | MD5, SHA-256 |

**Malware chronology:** Creeper (1971, first self-replicating program) → Brain (1986, first IBM-PC (MS-DOS) virus, Pakistan; Elk Cloner, 1982, on the Apple II came earlier) → Morris worm (1988) → ILOVEYOU (2000) → Stuxnet (2010, Iran's nuclear centrifuges) → WannaCry (2017). **More types:** boot sector virus (runs at start-up); multipartite virus (boot sector and files); scareware (fake alarms); cryptojacking (secret cryptocurrency mining).

| Attack | Key feature |
|---|---|
| SQL injection | Code typed into a web form reads or changes a database |
| Brute-force attack | Tries every possible password |
| Zero-day attack | Uses a flaw that the vendor has not yet patched |
| Whaling / quishing | Phishing aimed at top executives / through QR codes |
| SIM swap | Fraudster gets a duplicate SIM to receive OTPs |
| Cyber-squatting | Registers a brand's domain name in bad faith |
| Salami attack | Many tiny thefts that add up |

**Hackers:** white hat (ethical), black hat (criminal), grey hat (in between), hacktivist (political cause).

**IT Act, 2000 sections:** 43 = damage without permission; 65 = tampering with source code; 66 = hacking; **66A struck down** (Shreya Singhal case, 2015); 66C = identity theft; 66D = cheating by personation; 66F = cyber terrorism; 69A = blocking websites; 79 = safe harbour for intermediaries. The IT Act is still in force; the Digital India Act was a consultation draft in 2026 (check before the exam).

**Bodies:** National Cyber Security Policy (2013); NCIIPC (2014, under NTRO) protects critical information infrastructure; Cyber Swachhta Kendra (2017) is CERT-In's botnet-cleaning centre; Sanchar Saathi (DoT, 2023) blocks lost phones.

### E. Licensing

| Item | Fact |
|---|---|
| GNU Project / FSF | Richard Stallman, 1983 / 1985 |
| Four freedoms (0–3) | Run; study and change (needs source code); share copies; share changed versions |
| Copyleft (GNU GPL) | Changed versions must keep the same free licence |
| Permissive licences | MIT, BSD, Apache 2.0: keep the notice; little else |
| OSI (Open Source Initiative) | 1998; promotes the term "open source" |
| Linux kernel | Linus Torvalds, 1991 |

- **Creative Commons:** Lawrence Lessig and others founded it in 2001. Current version: 4.0 (2013). Four elements: BY (attribution), SA (ShareAlike), NC (NonCommercial), ND (NoDerivatives). SA and ND never appear together.
- **OER:** UNESCO adopted the term in 2002; UNESCO Recommendation on OER, 2019. David Wiley's **5Rs**: Retain, Reuse, Revise, Remix, Redistribute.

### F. Processors and codes

| Item | Fact |
|---|---|
| Von Neumann architecture | One memory for program and data (stored-program concept, 1945) |
| Harvard architecture | Separate memories for instructions and data |
| Flynn's taxonomy | SISD, SIMD (GPU), MISD, MIMD (multicore) |
| Pipelining | Overlaps fetch, decode and execute of different instructions |
| x86 / ARM | Intel 8086 family, CISC / RISC, most smartphones |
| RISC-V | Open, royalty-free instruction set; Indian chips SHAKTI (IIT Madras) and VEGA (C-DAC) use it |

- **Intel chronology:** 4004 (1971, 4-bit) → 8008 (1972, 8-bit) → 8086 (1978, 16-bit) → 80386 (1985, 32-bit) → Pentium (1993).
- **System bus:** data bus (two-way), address bus (one-way, CPU → memory), control bus.
- **Character codes:** BCD (4 bits per digit) → ASCII (7 bits, 128 characters) → extended ASCII and EBCDIC (8 bits; EBCDIC on IBM mainframes) → ISCII (Indian scripts, BIS 1991) → Unicode (1991; UTF-8, UTF-16; all scripts).
- **Units beyond YB:** ronnabyte (10²⁷) and quettabyte (10³⁰), added to SI in 2022. Binary names: kibibyte (KiB = 1024 bytes), mebibyte, gibibyte.

### G. History of computing and programming

| Year | Milestone |
|---|---|
| Ancient | Abacus, first counting tool |
| 1617 | Napier's bones (John Napier) |
| 1673 | Stepped Reckoner (Leibniz): multiplies and divides |
| 1804 | Jacquard loom: punched cards |
| 1822 | Difference Engine (Babbage) |
| 1890 | Hollerith's punched-card tabulator, US census; his firm became IBM (1924) |
| 1936 | Turing machine (Alan Turing) |
| 1941 | Z3 (Konrad Zuse), first working programmable computer |
| 1943–44 | Colossus (UK), broke German codes |
| 1949 | EDSAC (Maurice Wilkes, Cambridge), first practical stored-program computer |
| 1956 | HEC-2M at ISI Kolkata, the first computer in India |
| 1960 | TIFRAC (TIFR, Mumbai), the first computer built in India |
| 1975 / 1976 | Microsoft (Gates, Allen) / Apple (Jobs, Wozniak) |

| Language | Year | Creator |
|---|---|---|
| FORTRAN (FORmula TRANslation) | 1957 | John Backus, IBM |
| COBOL (COmmon Business-Oriented Language) | 1959 | Committee; Grace Hopper's influence |
| BASIC | 1964 | Kemeny and Kurtz |
| C | 1972 | Dennis Ritchie, Bell Labs |
| C++ | 1985 | Bjarne Stroustrup |
| Python | 1991 | Guido van Rossum |
| Java | 1995 | James Gosling, Sun Microsystems |

- **Language generations:** 1GL machine → 2GL assembly → 3GL high-level → 4GL (SQL) → 5GL (Prolog, AI).
- **OS chronology:** UNIX (1969) → MS-DOS (1981) → Mac OS (1984) → Windows 1.0 (1985) → Linux (1991) → Android (2008). Indian OS: BOSS Linux (C-DAC), BharOS (IIT Madras incubated, 2023).
- **Supercomputers:** National Supercomputing Mission (2015; C-DAC and IISc). Frontier (USA, 2022) was the first exascale system. TOP500 No. 1, November 2026: LineShine, China (check before the exam).

### H. Office, file formats and abbreviations

- **Shortcuts:** Ctrl+Z undo; Ctrl+Y redo; F7 spelling; F12 Save As; F5 slide show; Ctrl+H Replace.
- **Excel 2007 onwards:** 1,048,576 rows × 16,384 columns (last column XFD). COUNTA counts non-empty cells.
- **PowerPoint views:** Normal, Outline, Slide Sorter, Notes Page, Reading View, Slide Show.
- **Extensions:** .exe/.bat/.dll (executable, batch, library); .apk (Android app); .odt/.ods/.odp (OpenDocument); .epub (e-book); .iso (disc image); .psd (Photoshop); .flac (lossless audio).
- **Lossy:** JPEG, MP3, AAC. **Lossless:** PNG, GIF, TIFF, FLAC, ZIP. **Vector:** SVG, AI, EPS (scale without loss); raster images blur when enlarged.

| Abbreviation | Expansion | Abbreviation | Expansion |
|---|---|---|---|
| ADSL | Asymmetric Digital Subscriber Line | ISDN | Integrated Services Digital Network |
| API | Application Programming Interface | LCD | Liquid Crystal Display |
| CDMA | Code Division Multiple Access | LTE | Long Term Evolution |
| EEPROM | Electrically Erasable Programmable ROM | QR | Quick Response (code) |
| GPRS | General Packet Radio Service | SSL / TLS | Secure Sockets Layer / Transport Layer Security |
| HDMI | High-Definition Multimedia Interface | UTP | Unshielded Twisted Pair |
| IEEE | Institute of Electrical and Electronics Engineers | VGA | Video Graphics Array |
| IMEI | International Mobile Equipment Identity | WPA | Wi-Fi Protected Access |

"VIRUS = Vital Information Resources Under Siege" is only a popular backronym, not a real expansion.

### I. Digital initiatives in education: missing members

| Initiative | Year | Fact |
|---|---|---|
| SITE (Satellite Instructional Television Experiment) | 1975–76 | ISRO with NASA's ATS-6 satellite; TV lessons to about 2,400 villages |
| Countrywide Classroom | 1984 | UGC higher-education TV lessons on Doordarshan |
| Gyan Vani | 2001 | IGNOU educational FM radio; AIR stopped it in October 2014 |
| EDUSAT (GSAT-3) | 2004 | ISRO's first satellite only for education |
| NKN (National Knowledge Network) | 2010 | High-speed network that joins universities and research bodies; NIC runs it |
| NROER (National Repository of OER) | 2013 | CIET–NCERT open resources for schools |
| e-Pathshala | 2015 | NCERT e-textbooks portal and app |
| SAMARTH | About 2019 | e-governance (ERP) platform for universities, under NMEICT |
| NEAT (National Educational Alliance for Technology) | 2019 | AICTE; AI-based adaptive learning with ed-tech firms |
| PRAGYATA | July 2020 | MoE digital-education guidelines: Plan, Review, Arrange, Guide, Yak (talk), Assign, Track, Appreciate |
| NDEAR (National Digital Education Architecture) | 29 July 2021 | Digital infrastructure blueprint for education; launched with ABC |

**Chronology:** SITE (1975) → Countrywide Classroom (1984) → Gyan Vani (2001) → EDUSAT (2004) → NKN (2010) → NROER (2013) → e-Pathshala (2015) → PRAGYATA (2020) → NDEAR (2021).

### J. E-governance: missing members

- **Stages of e-governance (Gartner):** Information → Interaction → Transaction → Transformation.
- **C2G** (Citizen to Government) completes the model list: online tax returns, grievances.
- **SMART governance:** Simple, Moral, Accountable, Responsive, Transparent.
- **NeGP** (National e-Governance Plan, 2006): 27 Mission Mode Projects, later 31. Core: State Data Centres, SWAN, CSCs. **e-Kranti** (NeGP 2.0, 2015).
- **Early state projects:** Gyandoot (Madhya Pradesh, 2000: rural kiosks); FRIENDS (Kerala: bill payment); Bhoomi (Karnataka: land records); e-Seva (Andhra Pradesh); Lokvani (Uttar Pradesh: grievances).

| Platform | Launch | Fact |
|---|---|---|
| DBT (Direct Benefit Transfer) | 1 Jan 2013 | Benefits straight to bank accounts; JAM = Jan Dhan, Aadhaar, Mobile |
| Jeevan Pramaan | Nov 2014 | Digital life certificate for pensioners |
| BharatNet | NOFN 2011; renamed 2015 | Optical fibre to gram panchayats |
| e-NAM | 14 April 2016 | Online national agriculture market |
| PMGDISHA | Feb 2017 | Digital literacy for rural households |
| Aarogya Setu | 2 April 2020 | COVID-19 contact-tracing app |
| PM-WANI | Dec 2020 | Public Wi-Fi through local data offices |
| e-RUPI | 2 Aug 2021 | Purpose-specific digital voucher (NPCI) |
| ABDM (Ayushman Bharat Digital Mission) | 27 Sept 2021 | Health ID (ABHA) |
| Bhashini | July 2022 | AI translation across Indian languages |
| DigiYatra | 1 Dec 2022 | Face-recognition boarding at airports |

### K. Emerging technology and cloud: missing members

- **AI:** John McCarthy coined the term (Dartmouth, 1956). ELIZA (1966) was the first chatbot. IBM's Deep Blue beat Kasparov at chess (1997).
- **Big data 3 Vs:** Volume, Velocity, Variety (later Veracity, Value).
- **AR / VR:** AR adds digital objects to the real view (Pokémon Go). VR replaces the view completely.
- **Blockchain:** Bitcoin paper, 2008 (Satoshi Nakamoto). **Metaverse:** term from Neal Stephenson's *Snow Crash* (1992).
- **Cloud deployment models (NIST):** public, private, hybrid, community. **NIST characteristics:** on-demand self-service, broad network access, resource pooling, rapid elasticity, measured service. **MeghRaj** = Government of India cloud (2014).

---

## Likely in December 2026

**Expected 5 ICT questions (blueprint from the June 2024 – June 2026 pattern):**
1. **Single choice:** an abbreviation or network property (IMAP, DNS, DHCP, IPv6 length, valid IPv4) with near-miss options.
2. **Statement selection:** pick system software / primary memory / input devices / network devices from 5 items (key usually "3 only").
3. **Match list:** threat ↔ description (phishing, pharming, ransomware, keylogger) with the phishing/pharming swap as a distractor.
4. **Sequence:** descending order of 4 numbers in bases 2/4/8/16, at least one with a fraction; or an order by speed/capacity/coverage/chronology.
5. **Assertion–reason:** an ICT fact plus its explanation (ROM/RAM, e-mail asynchronous, VoIP, or a digital initiative).

**Trends to expect**
- Assertion–reason items (all 4 so far came in the December 2025 cycle).
- "Choose the WRONG/RIGHT statements" built from new terms (IoT, RFID/FASTag, VLC, SDN, Pegasus, Budapest Convention, Kali Linux, Quillbot).
- Harder number-base ordering with fractional parts.
- Practical items: input devices, steps to delete e-mail, SI byte units (10ⁿ), Excel references.

**Syllabus gaps a setter may use next**
- **ICT and governance:** no item since 2023. Revise UMANG, DigiLocker, GeM, Aadhaar (12-digit, UIDAI), MyGov, CSCs, Digital India pillars, DPDP Act 2023 and Rules 2025.
- **Digital initiatives in HE:** SWAYAM credit transfer (40%, 2021 regulations), ABC and APAAR, NAD in DigiLocker, NDLI (IIT Kharagpur), Shodhganga vs Shodhgangotri, ONOS (January 2025), SWAYAM Plus, PM eVidya.
- **E-mail and conferencing:** SMTP/POP3/IMAP, Cc vs Bcc, synchronous vs asynchronous tools, latency/jitter/codec/bandwidth.
- **Intranet/extranet**, URL parts and domain levels (ccTLD vs gTLD).

**Recent developments up to November 2026**
- DPDP Rules, 2025 notified 13–14 November 2025; Data Protection Board of India set up.
- UN Convention against Cybercrime ("Hanoi Convention"): adopted 24 December 2024, opened for signature 25 October 2025; India signed 25 September 2026. India is still not a party to the Budapest Convention (check before the exam).
- ONOS: 13,000+ journals from 32 publishers (PIB, July 2026) (check before the exam).
- SWAYAM: 4,400+ unique courses, about 5.8 crore enrolments (January 2026); SWAYAM Prabha has 48 DTH channels (PIB, March 2026) (check before the exam).
- IndiaAI Mission (March 2024): GPU common compute (38,000+ GPUs onboarded) for Indian start-ups and academia.
- Wi-Fi 7 = IEEE 802.11be (published 2025). Skype closed in May 2025 (Microsoft Teams replaced it).
- Brand Finance 2026: Accenture, TCS, Infosys are the top three IT services brands.

---

## Last-day revision sheet

1. Bit = binary digit, smallest unit; nibble = 4 bits; byte = 8 bits = 1 character.
2. KB = 2¹⁰ bytes; MB = 2²⁰; GB = 2³⁰; TB = 2⁴⁰ = 1024 × 1024 × 1024 KB; PB = 2⁵⁰.
3. SI form: KB 10³, MB 10⁶, GB 10⁹, TB 10¹²; one billion characters ≈ 1 GB.
4. Data hierarchy: bit, byte, field, record, file, database.
5. Time: s > ms > µs > ns > ps.
6. Download time = size in bits ÷ speed in bits/s; MB × 8 = Mb.
7. Hex digits 0–9, A–F; octal 0–7; computers use binary.
8. Group 3 bits for octal, 4 for hex, 2 for base 4.
9. .101₂ = 0.625; .11₂ = 0.75; .C₁₆ = 0.75; .2₈ = 0.25; .2₄ = 0.5.
10. Base-ordering: convert every number fully, including the fraction.
11. 2's complement = invert + 1 (−15 = 11110001).
12. Generations: vacuum tube → transistor → IC → microprocessor (VLSI) → AI.
13. Power: super > mainframe > mini > micro; CRAY-1, IBM S/390, PDP-11, IBM PC.
14. ENIAC (1945–46), UNIVAC I (1951), IBM 701 (1952), IBM 650 (1953), Mark I (1937–44).
15. Engelbart = mouse; Berners-Lee = WWW (CERN, 1989); Moore's Law = doubling about every 2 years.
16. CPU = ALU + CU + registers; ALU adds and compares; clock in GHz.
17. Instruction cycle: fetch, decode, execute, store.
18. PC = next instruction address; IR = current instruction; MAR = address; MDR = data.
19. BIOS in ROM runs POST, then the bootstrap loader loads the OS; CMOS keeps date/time.
20. RAM volatile; ROM non-volatile; ROM holds the start-up routine.
21. DRAM = main memory; SRAM = cache; flash = phones, pen drives, SSD, cameras.
22. Primary: registers, cache, RAM, ROM. Secondary: HDD, SSD, optical, tape.
23. Hierarchy down: cheaper per bit, slower access, larger capacity.
24. CD < DVD < Blu-ray < hard disk (capacity).
25. Virtual memory = disk used as an illusion of large main memory.
26. Programs run from RAM, loaded from secondary storage.
27. System software: OS, compiler, interpreter, assembler, linker, loader, drivers, utilities.
28. Application software: Word, Excel, database, Photoshop, browser, games.
29. Compiler = whole program; interpreter = line by line; assembler = assembly → machine.
30. Programming order: edit, compile, link, execute.
31. C and SQL are high-level; machine language is not portable.
32. OS evolution (NTA key; not true history): batch, single-user single-task, multiprocessing, real-time.
33. GUI = WIMP; CLI needs commands; GUI uses more memory.
34. Open source = source code shared, modifiable (Linux, Firefox, MySQL); shareware = try before buying.
35. Right to use software = licence; CC BY = most liberal OER licence.
36. Excel: $E$5 absolute; E$5 row fixed; $E5 column fixed; E5 relative.
37. SUMIF(range, criteria, sum_range); SUMIFS(sum_range, range, criteria, …).
38. ##### narrow column; #VALUE! text; #REF! bad reference; #DIV/0! divide by zero.
39. Mail merge = same letter to many people (Word).
40. Images: JPEG (lossy), PNG, GIF, BMP, TIFF; audio: MP3, WAV, WMA, MIDI; video: MP4, AVI, WMV.
41. CD-ROM = Compact Disc ROM; UPS = Uninterruptible Power Supply; SMS = Short Message Service.
42. SMTP = Simple Mail Transfer Protocol; HTTP = HyperText Transfer Protocol; MAC = Media Access Control.
43. RFID = Radio Frequency Identification (FASTag); GUI = Graphical User Interface; JPEG = Joint Photographic Experts Group.
44. PAN < LAN < MAN < WAN.
45. IEEE 802.3 = Ethernet LAN; 802.11 = Wi-Fi; 802.15 = Bluetooth/WPAN.
46. Topologies: bus, star, ring, mesh, tree, hybrid (no "chain").
47. Modem modulates; router uses IP; NIC has MAC; repeater regenerates; hub broadcasts; switch targets.
48. IPv4 32 bits (0–255 × 4); IPv6 128 bits (4× longer; address space 2⁹⁶× larger); MAC 48 bits (6 hex pairs).
49. IP gives location (logical, can be dynamic); MAC identifies device (physical, rarely changes).
50. Simplex = radio; half duplex = walkie-talkie; full duplex = telephone.
51. Packet switching: different routes, different order; TCP reassembles.
52. OSI: Physical, Data link, Network, Transport, Session, Presentation, Application.
53. SMTP sends; POP3 downloads; IMAP keeps on server; DNS name → IP; DHCP assigns IP.
54. URL = protocol + domain name + path/file; .in = ccTLD; .com = commercial.
55. Browsers: Chrome, Firefox, Safari, Edge. Search engines: Google, Bing, Yahoo, DuckDuckGo.
56. Web 2.0 = collaborative/social; Web 3.0 = semantic, intelligent, decentralised.
57. Blog = reverse chronological personal journal; wiki = anyone edits; podcast = series of media files.
58. Cloud = on-demand computing like a utility; web e-mail = SaaS; Dropbox = cloud storage.
59. Intranet = private network using Internet protocols; extranet = authorised outsiders.
60. Bcc hidden from all; Bcc recipient sees To and Cc.
61. E-mail is asynchronous; video chat, virtual classroom, audio conferencing are synchronous.
62. VoIP = Voice over Internet Protocol: calls over broadband instead of PSTN.
63. Phishing = fake e-mails; pharming = redirect to fake site by malicious code.
64. Trojan = looks harmless; ransomware = locks files for money; keylogger = records keys; worm = spreads without host.
65. Time bomb = date/time; logic bomb = condition; trapdoor = secret access; polymorphic = changing copies.
66. Firewall filters traffic by rules (hardware or software); not a security risk.
67. Integrity = data not altered; confidentiality = only authorised read.
68. CAPTCHA = security; a variation of the Turing test.
69. Pegasus = spyware; India not in Budapest Convention; India signed UN Cybercrime Convention (Sept 2026).
70. CERT-In (2004, MeitY); IT Act 2000; DPDP Act 2023 + Rules Nov 2025.
71. SWAYAM (9 July 2017): Class 9 to PG, up to 40% credits per semester (20% in 2016), 10 coordinators.
72. NPTEL = IITs + IISc (2003); NDLI = IIT Kharagpur; e-PG Pathshala = PG content.
73. Shodhganga = full-text theses; Shodhgangotri = synopses; IRINS = research information management.
74. NAD = academic awards store (DigiLocker); ABC (2021) = credit bank; APAAR = one nation one student ID.
75. SAKSHAT = one-stop education portal (2006); FOSSEE = reduce proprietary software; e-Yantra = robotics.
76. NMEICT = National Mission on Education through ICT (2009); CIET = Central Institute of Educational Technology.
77. UMANG = single app for government services; BHIM = UPI payments; eBiz = G2B; GeM = procurement.
78. MyGov (2014) = citizen participation; Aadhaar = 12 digits by UIDAI.
79. Digital India (1 July 2015): 3 vision areas, 9 pillars.
80. E-governance increases transparency; CSCs deliver e-services in villages.

### Not yet asked (from standard lists)

- Ports: HTTP 80, HTTPS 443, SMTP 25, DNS 53, POP3 110, IMAP 143, FTP 20/21, SSH 22.
- Coaxial cable uses a BNC connector; telephone uses RJ11; Ethernet uses RJ45.
- HDMI carries digital video and audio; VGA is analog video.
- OSI data units: bit, frame, packet, segment, data.
- Full mesh of n nodes needs n(n−1)/2 links; star is the most common LAN.
- IPv4 class C = 192–223; 127.0.0.1 = loopback; 192.168.x.x is private.
- ICANN = names and numbers; W3C = web standards (Berners-Lee); IETF = RFCs.
- Symmetric = one shared key (AES); asymmetric = public/private keys (RSA).
- AAA = Authentication, Authorisation, Accounting.
- Brain (1986) = first IBM-PC (MS-DOS) virus (Elk Cloner, 1982, Apple II, came earlier); Creeper (1971) = first self-replicating program.
- IT Act Section 66A struck down (Shreya Singhal, 2015); 66F = cyber terrorism.
- GNU/FSF = Richard Stallman; Linux = Linus Torvalds (1991); GPL = copyleft; MIT = permissive.
- Creative Commons: Lessig, 2001; elements BY, SA, NC, ND; OER 5Rs (Wiley).
- Von Neumann = one memory for program and data; Harvard = separate memories.
- ASCII 7 bits (128); EBCDIC 8 bits (IBM); ISCII = Indian scripts; Unicode = all scripts.
- First computer in India: HEC-2M (ISI Kolkata, 1956); first built in India: TIFRAC (1960).
- FORTRAN = Backus; C = Ritchie; C++ = Stroustrup; Java = Gosling; Python = van Rossum.
- SITE (1975) → Countrywide Classroom (1984) → EDUSAT (2004) → NKN (2010) → NDEAR (2021).
- E-governance stages: information, interaction, transaction, transformation; NeGP 2006, e-Kranti 2015.
- AI term: John McCarthy (1956); big data 3 Vs: volume, velocity, variety.

---

## Self-test

1. An IPv6 address has how many bits? How many times longer is it than IPv4?
2. Arrange in descending order: A (1212)₃, B (110001.1)₂, C (61)₈, D (31.4)₁₆.
3. True or false: "A Bcc recipient can see the addresses in the To and Cc fields."
4. Match: (A) Pharming (B) Phishing (C) Keylogger (D) Ransomware with (I) records key presses (II) encrypts files and demands payment (III) fake but genuine-looking e-mail (IV) redirects to a fake website.
5. Which are system software? A. Linker B. Spreadsheet C. Assembler D. Device driver E. Media player.
6. Assertion (A): Flash memory is non-volatile. Reason (R): Flash memory keeps its data when power is switched off. Choose the right option.
7. Expand IMAP, PSTN and RFID.
8. Which device regenerates a weak signal: hub, repeater, router or modem?
9. A 120 MB file is downloaded at 30 Mbps. How many seconds does it take?
10. Which is NOT a valid IPv4 address: 10.20.30.40, 192.168.1.300, 8.8.8.8, 172.16.0.1?
11. Arrange by increasing access time: hard disk, cache, registers, RAM, magnetic tape.
12. Cell B2 has `=$A2*C$1`. You copy it to D4. What formula appears?
13. Which portal is the online store of degrees and mark sheets?
14. Which repository holds full-text PhD theses, and which holds synopses?
15. Name the generation that used integrated circuits.
16. Choose the WRONG statements: A. GUI = Graphical User Interface. B. SMTP = Simple Mail Transfer Plan. C. UPS = Uninterruptible Power Supply. D. CD-ROM = Computer Disk Read Only Memory.
17. Which layer of the OSI model is directly above the Network layer?
18. Under the 2021 UGC regulations, what share of a semester's courses may come from SWAYAM?
19. Which security aspect ensures that data is not changed by unauthorised people?
20. Name the transmission mode of a walkie-talkie.
21. UMANG, BHIM, GeM: match each to "single app for government services", "UPI payments", "government procurement".
22. Is (2E)₁₆ equal to (56)₈? Show the check.

**Answers**
1. 128 bits; 4 times.
2. A = 27 + 18 + 3 + 2 = 50; B = 49.5; C = 49; D = 49.25. Order: **A, B, D, C**.
3. True. (Bcc recipients see To and Cc, but not other Bcc addresses.)
4. A-IV, B-III, C-I, D-II.
5. A, C and D.
6. Both A and R are true, and R explains A.
7. Internet Message Access Protocol; Public Switched Telephone Network; Radio Frequency Identification.
8. Repeater.
9. 120 × 8 = 960 Mb; 960 ÷ 30 = **32 s**.
10. 192.168.1.300 (300 is above 255).
11. Registers, cache, RAM, hard disk, magnetic tape.
12. `=$A4*E$1` (2 columns right, 2 rows down; $A stays, row 2 → 4; C → E, $1 stays).
13. NAD (National Academic Depository), now in DigiLocker.
14. Shodhganga (theses); Shodhgangotri (synopses).
15. Third generation.
16. B and D are wrong (Protocol; Compact Disc).
17. Transport layer.
18. Up to 40%.
19. Integrity.
20. Half duplex.
21. UMANG = single app; BHIM = UPI payments; GeM = procurement.
22. Yes. (2E)₁₆ = 46; (56)₈ = 5 × 8 + 6 = 46.
