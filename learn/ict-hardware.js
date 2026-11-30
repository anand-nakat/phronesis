/* Learn chapter: Hardware, memory and number systems (Unit 8) */
(() => {
  const AR = [
    'Both A and R are true, and R is the correct explanation of A',
    'Both A and R are true, but R is NOT the correct explanation of A',
    'A is true, but R is false',
    'A is false, but R is true',
  ];

  /* ictBase: a number in base 2, 4, 8 or 16 as place-value cells. Tap a digit to change it.
     The value is kept in 64ths, so every place in these bases is a whole number of units. */
  const SYM = '0123456789ABCDEF';
  const SUB = (n) => String(n).replace(/\d/g, (d) => '₀₁₂₃₄₅₆₇₈₉'[d]);
  const WID = { 2: [8, 4], 4: [4, 2], 8: [3, 2], 16: [2, 1] };
  const FRL = { 2: '½', 4: '¼', 8: '⅛', 16: '1/16', 64: '1/64' };
  const SAY = {
    2: 'Each place is worth 2 times the place on its right. Group the bits in 3s for octal and in 4s for hex, from the point outwards.',
    4: 'Each place is worth 4 times the place on its right. One base-4 digit is exactly 2 bits.',
    8: 'Each place is worth 8 times the place on its right. One octal digit is exactly 3 bits.',
    16: 'Each place is worth 16 times the place on its right. One hex digit is exactly 4 bits. A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.',
  };
  const digitsOf = (u, b, F) => {
    let n = Math.floor(u / 64), f = u % 64;
    const I = [], R = [];
    for (let k = 0; k < WID[b][0]; k++) { I.unshift(n % b); n = Math.floor(n / b); }
    for (let j = 0; j < F; j++) { f *= b; R.push(Math.floor(f / 64)); f %= 64; }
    return { I, R };
  };
  const show = (u, b, frac) => {
    if (b === 10) return String(u / 64);
    const { I, R } = digitsOf(u, b, frac ? WID[b][1] : 0);
    const r = R.map((d) => SYM[d]).join('').replace(/0+$/, '');
    return I.map((d) => SYM[d]).join('').replace(/^0+(?=.)/, '') + (r ? '.' + r : '');
  };
  LW.ictBase = function (root, o) {
    const bases = o.bases || [2, 4, 8, 16], frac = o.frac !== false;
    let b = o.base || bases[0], u = Math.round((o.v || 0) * 64);
    const ok = (x) => x >= 0 && x < 256 * 64 && x % (frac ? 4 : 64) === 0;
    const draw = () => {
      const W = WID[b][0], { I, R } = digitsOf(u, b, frac ? WID[b][1] : 0);
      const cells = [
        ...I.map((d, i) => ({ d, w: b ** (W - 1 - i) * 64, pv: b ** (W - 1 - i), lab: String(b ** (W - 1 - i)) })),
        ...R.map((d, j) => ({ d, w: 64 / b ** (j + 1), pv: 1 / b ** (j + 1), lab: b === 2 && j === 3 ? '¹⁄₁₆' : FRL[b ** (j + 1)], fr: true })),
      ];
      const terms = cells.filter((c) => c.d).map((c) => `${c.d} × ${c.pv}`);
      root.innerHTML = `<div class="ln-ib">
        ${bases.length > 1 ? `<div class="ln-ib-top"><span>Base</span><div class="ln-seg">${bases.map((x) => `<button type="button" data-b="${x}" class="${x === b ? 'on' : ''}" aria-label="Base ${x}">${x}</button>`).join('')}</div></div>` : ''}
        <div class="ln-ib-row">${cells.map((c, i) => `${c.fr && !cells[i - 1].fr ? '<span class="ln-ib-pt">.</span>' : ''}<button type="button" class="ln-ib-c${c.d ? ' nz' : ''}${c.fr ? ' fr' : ''}" data-p="${i}" aria-label="Digit worth ${c.lab}"><b>${SYM[c.d]}</b><small>${c.lab}</small></button>`).join('')}</div>
        <div class="ln-formula">(${show(u, b, frac)})${SUB(b)} = ${terms.length ? terms.join(' + ') : '0'} = <b>${u / 64}</b></div>
        <div class="ln-ib-same">${[2, 4, 8, 16, 10].map((x) => `<span class="ln-chip${x === b ? ' on' : ''}">(${show(u, x, frac)})<sub>${x}</sub></span>`).join('')}</div>
        <p class="ln-res">Tap a digit to change it. ${SAY[b]}</p></div>`;
      root.querySelectorAll('[data-b]').forEach((x) => (x.onclick = () => { b = +x.dataset.b; draw(); }));
      root.querySelectorAll('.ln-ib-c').forEach((x) => (x.onclick = () => {
        const c = cells[+x.dataset.p];
        for (let k = 1; k <= b; k++) {
          const nu = u - c.d * c.w + ((c.d + k) % b) * c.w;
          if (ok(nu)) { u = nu; break; }
        }
        draw();
      }));
    };
    draw();
  };

  learnAdd({
    id: 'ict-hardware', title: "Hardware, memory and number systems", minutes: 40, css: true,
    blurb: "The CPU, input and output devices, memory, data units, number systems and computer generations.",
    notes: { file: '04-ict', sections: ["1. Hardware: CPU and its parts", "2. Input, output and storage devices", "3. Memory and storage", "4. Data units and storage calculations", "5. Number systems", "6. Computer generations, types and history", "F. Processors and codes", "G. History of computing and programming"] },
    ideas: [
      {
        id: 'cpu', title: 'The CPU and start-up', line: 'The CPU is the <em>brain</em>: the ALU calculates, the CU directs, registers hold.',
        say: 'Every computer works as input, processing, output and storage. The CPU does the processing. Its ALU adds and compares, its control unit directs the flow of data, and its registers are the fastest memory of all.',
        preview: { type: 'match', lt: 'Part', rt: 'What it does', left: ['ALU', 'Control unit (CU)', 'Registers', 'Clock'], right: ['Does arithmetic and logic: adds and compares', 'Directs the flow of data and instructions', 'Tiny, fastest memory inside the CPU', 'Sets the speed of the CPU, in GHz'] },
        screens: [
          { kind: 'explore', h: 'Match each part with its job.', say: 'Tap a part, then its job. The first four are inside the CPU. The BIOS and the CMOS help the computer start.',
            w: { type: 'match', lt: 'Part', rt: 'What it does', left: ['ALU', 'Control unit (CU)', 'Registers', 'Clock', 'BIOS', 'CMOS'], right: ['Does arithmetic and logic: adds and compares', 'Directs the flow of data and instructions', 'Tiny, fastest memory inside the CPU', 'Sets the speed of the CPU, in GHz', 'Firmware in ROM: tests the hardware (POST), then runs the bootstrap loader', 'Small battery-powered memory: keeps date, time and BIOS settings'] } },
          { kind: 'check', h: 'A laptop advert gives its processor speed. Which unit does it use?', opts: ['Gigahertz (GHz)', 'Gigabytes (GB)', 'Megabits per second (Mbps)', 'Bits'], ans: 0, trap: 1,
            trapWhy: 'Gigabytes measure storage, not speed. NTA uses "clock speed in megabytes" as a false statement.',
            work: [
              { t: 'The clock sets the speed of the CPU.', n: 'It ticks a fixed number of times each second.' },
              { t: 'Ticks per second are measured in hertz: MHz or GHz.', ok: true, n: 'So speed is in GHz.' },
              { t: 'Processor speed is measured in gigabytes or bits.', ok: false, n: 'GB and bits measure data size.' },
              { t: 'Processor speed is measured in Mbps.', ok: false, n: 'Mbps is a network line speed.' },
              { t: 'Answer: <b>gigahertz (GHz)</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'Follow one instruction through the CPU.', say: 'Move the slider. The CPU repeats these four steps for every instruction. Watch which register does what.',
            w: { type: 'steps', items: [
              { k: 'Fetch', t: '1. Fetch', tag: 'PC, MAR, MDR, IR', d: 'The Program Counter (PC) gives the address of the next instruction. The address goes to the MAR. The instruction comes back through the MDR into the Instruction Register (IR).' },
              { k: 'Decode', t: '2. Decode', tag: 'CU, IR', d: 'The control unit reads the instruction in the IR and works out what it must do.' },
              { k: 'Execute', t: '3. Execute', tag: 'ALU, accumulator', tagc: 'warn', d: 'The ALU does the arithmetic or the comparison. The result goes into the accumulator.' },
              { k: 'Store', t: '4. Store (write back)', tag: 'Memory', tagc: 'green', d: 'The result is written back to memory. Then the cycle starts again with the next instruction.' },
            ] } },
          { kind: 'check', h: 'The BIOS must work before any disk is read. Where is the BIOS program itself stored?', opts: ['ROM', 'Hard disk', 'Graphics (GPU) memory', 'CMOS memory'], ans: 0, trap: 3,
            trapWhy: 'The CMOS sits next to the BIOS and keeps the BIOS settings. But the BIOS program itself is in ROM.',
            work: [
              { t: 'Firmware is software stored permanently in hardware (ROM, flash).', n: 'It must survive when the power is off.' },
              { t: 'The BIOS is stored in CMOS memory.', ok: false, n: 'CMOS keeps only the BIOS settings, the date and the time.' },
              { t: 'The BIOS is stored on the hard disk.', ok: false, n: 'The BIOS runs first. Its bootstrap loader then loads the OS from the disk. So the BIOS cannot depend on the disk.' },
              { t: 'The BIOS is stored in graphics (GPU) memory.', ok: false, n: 'GPU memory holds images for the screen. It is volatile.' },
              { t: 'The BIOS is stored in ROM.', ok: true, n: 'ROM keeps the start-up routine without power.' },
              { t: 'Answer: <b>ROM</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'CPU = ALU (adds and compares) + CU (directs) + registers (fastest). Clock speed in GHz. Intel and AMD make CPUs; a CPU can have many cores.',
            'Cycle: fetch → decode → execute → store. PC = next address; IR = current instruction; MAR = address; MDR = data; accumulator = ALU result.',
            'Start-up: power on → BIOS (in ROM) → POST → bootstrap loader puts the OS into RAM. CMOS keeps the date and time.',
            'CISC = many complex instructions; RISC = small, simple set. Moore (1965): transistors on a chip double about every two years.'] },
        ],
      },
      {
        id: 'devices', title: 'Input and output devices', line: 'Ask one question: does data go <em>into</em> the computer, <em>out</em> of it, or <em>both</em>?',
        say: 'Input devices send data in. Output devices show or print the result. A touchscreen does both. A pen drive or a DVD-R stores data: it is storage, not an input device.',
        preview: { type: 'sort', buckets: ['Input', 'Output', 'Both / storage'], ask: 'Where does the data go?', items: [
          { t: 'Light pen', b: 0, why: 'You point at the screen with it: a pointing input device.' },
          { t: 'Plotter', b: 1, why: 'It draws large printed output, such as maps and plans.' },
          { t: 'Touchscreen', b: 2, why: 'You touch it (input) and it shows the result (output).' },
          { t: 'DVD-R', b: 2, why: 'It stores data. It is not an input device.' },
        ] },
        screens: [
          { kind: 'explore', h: 'Sort the devices.', say: 'Tap a group for each device. A wrong tap shows you why.', w: { type: 'sort', buckets: ['Input', 'Output', 'Both / storage'], ask: 'Where does the data go?', items: [
            { t: 'Keyboard', b: 0, why: 'You type data in.' },
            { t: 'Plotter', b: 1, why: 'It draws large printed output, such as maps and plans.' },
            { t: 'Touchscreen', b: 2, why: 'It takes touch (input) and shows the result (output).' },
            { t: 'DVD-R', b: 2, why: 'It stores data. NTA lists it as a trap among input devices.' },
            { t: 'OMR reader', b: 0, why: 'It reads pen or pencil marks on answer sheets into the computer.' },
            { t: 'Projector', b: 1, why: 'It shows the screen on a wall.' },
            { t: 'Microphone', b: 0, why: 'Speech goes in. It helps a student who cannot see.' },
            { t: 'Pen drive', b: 2, why: 'It stores data (flash memory).' },
          ] } },
          { kind: 'check', h: 'Which of these is an output device only?', opts: ['Plotter', 'Touchscreen', 'Scanner', 'Joystick'], ans: 0, trap: 1,
            trapWhy: 'A touchscreen shows output, but it also takes input by touch. So it is not "output only".',
            work: [
              { t: 'A scanner is output-only.', ok: false, n: 'It copies a paper page into the computer: input.' },
              { t: 'A joystick is output-only.', ok: false, n: 'It is a pointing device for games: input.' },
              { t: 'A touchscreen is output-only.', ok: false, n: 'It also takes touch input, so it is both.' },
              { t: 'A plotter is output-only.', ok: true, n: 'It draws large printed output.' },
              { t: 'Answer: <b>plotter</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'Machines that read data for you.', say: 'Tap a method, then what it reads. These are automatic data capture methods.',
            w: { type: 'match', lt: 'Method', rt: 'What it reads', left: ['OCR', 'OMR', 'MICR', 'RFID', 'Barcode reader', 'Biometric scanner'], right: ['Printed or typed text, turned into editable text (car number plates too)', 'Pen or pencil marks in fixed places (MCQ answer sheets)', 'Magnetic-ink characters at the bottom of bank cheques', 'A chip and antenna, read by radio from a distance (FASTag, library books)', 'The black and white bars on products', 'Fingerprint, retina or face (this is not RFID)'] } },
          { kind: 'check', h: 'A bank sorts cheques by machine. The account details at the bottom are printed in special magnetic ink. Which technology reads them?', opts: ['MICR', 'OCR', 'OMR', 'RFID'], ans: 0, trap: 1,
            trapWhy: 'OCR also reads printed characters, but with light. Magnetic ink is the clue: that is MICR.',
            work: [
              { t: 'The clue word is "magnetic ink".', n: 'Look for "magnetic" in the full forms.' },
              { t: 'OCR (Optical Character Recognition) reads magnetic ink.', ok: false, n: 'OCR reads ordinary print with light.' },
              { t: 'OMR (Optical Mark Recognition) reads magnetic-ink characters.', ok: false, n: 'OMR reads marks in boxes, not characters.' },
              { t: 'RFID (Radio Frequency Identification) reads magnetic ink.', ok: false, n: 'RFID reads a chip by radio.' },
              { t: 'MICR (Magnetic Ink Character Recognition) reads magnetic-ink characters.', ok: true, n: 'Used on cheques.' },
              { t: 'Answer: <b>MICR</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Input: keyboard, mouse, joystick, light pen, scanner, microphone, webcam, OCR, OMR, MICR, RFID, Braille keyboard. Output: monitor, printer, plotter, speaker, projector. Both: touchscreen.',
            'OCR = printed text; OMR = marks on answer sheets; MICR = cheques; RFID = FASTag; biometrics is not RFID.',
            'OLED: each pixel makes its own light, so no backlight; thinner, brighter, wider view, less power and heat.',
            'Voice narration in PowerPoint needs only a sound card and a microphone. A standard keyboard has F1 to F12; there is no F13.'] },
        ],
      },
      {
        id: 'memory', title: 'Memory and storage', line: 'Near the CPU, memory is <em>fast and costly</em>. Far from it, storage is <em>slow, cheap and big</em>.',
        say: 'Primary memory (registers, cache, RAM, ROM) works directly with the CPU. Secondary storage (SSD, hard disk, optical disc, tape) keeps data without power. A program waits on the disk, but it runs from RAM.',
        preview: { type: 'steps', items: [
          { k: 'Registers', t: 'CPU registers', tag: 'Primary', d: 'Inside the CPU. The fastest and costliest per bit.' },
          { k: 'Cache', t: 'Cache memory', tag: 'Primary', d: 'Small, very fast SRAM on or near the CPU.' },
          { k: 'RAM', t: 'Main memory (RAM)', tag: 'Primary', d: 'Holds the programs that are running now. Volatile.' },
          { k: 'SSD', t: 'Solid-state drive', tag: 'Secondary', tagc: 'warn', d: 'Flash storage with no moving parts.' },
          { k: 'HDD', t: 'Magnetic hard disk', tag: 'Secondary', tagc: 'warn', d: 'Platter → tracks → sectors.' },
          { k: 'Optical', t: 'Optical disc', tag: 'Secondary', tagc: 'warn', d: 'CD, DVD, Blu-ray.' },
          { k: 'Tape', t: 'Magnetic tape', tag: 'Secondary', tagc: 'warn', d: 'The slowest and cheapest per bit. Used for backups.' },
        ] },
        screens: [
          { kind: 'explore', h: 'Walk down the memory hierarchy.', say: 'Move the slider from the top (registers) to the bottom (tape). Going down, cost per bit falls, access time grows and capacity grows.',
            w: { type: 'steps', items: [
              { k: 'Registers', t: '1. CPU registers', tag: 'Primary', d: 'Inside the CPU. The fastest and costliest per bit. Volatile.' },
              { k: 'Cache', t: '2. Cache memory', tag: 'Primary', d: 'Small, very fast SRAM on or near the CPU. It holds data about the programs that run now.' },
              { k: 'RAM', t: '3. Main memory (RAM)', tag: 'Primary', d: 'Mostly DRAM. A program is loaded here from the disk, then the CPU runs it. Volatile.' },
              { k: 'SSD', t: '4. Solid-state drive (SSD)', tag: 'Secondary', tagc: 'warn', d: 'Flash storage, no moving parts. Faster, lighter and uses less power than an HDD.' },
              { k: 'HDD', t: '5. Magnetic hard disk (HDD)', tag: 'Secondary', tagc: 'warn', d: 'A platter is split into tracks, and tracks into sectors. A cluster is a group of sectors.' },
              { k: 'Optical', t: '6. Optical disc', tag: 'Secondary', tagc: 'warn', d: 'CD-ROM (about 700 MB) < DVD (4.7 GB) < Blu-ray (25 GB per layer).' },
              { k: 'Tape', t: '7. Magnetic tape', tag: 'Secondary', tagc: 'warn', d: 'The slowest access and the lowest cost per bit.' },
            ] } },
          { kind: 'check', h: 'A designer moves some data from RAM to an SSD. Which property of that data\'s storage gets WORSE?', opts: ['Access time', 'Cost per bit', 'Capacity available', 'Keeping the data without power'], ans: 0, trap: 1,
            trapWhy: 'Cost is the first thing many people expect to get worse. But the SSD sits below RAM in the hierarchy, so its cost per bit is LOWER.',
            work: [
              { t: 'RAM is primary memory. The SSD is one step down the hierarchy.', n: 'Going down: cheaper per bit, slower, bigger.' },
              { t: 'Moving down from RAM to an SSD makes the cost per bit higher.', ok: false, n: 'Cost per bit falls going down. This change is better, not worse.' },
              { t: 'The SSD gives less capacity than RAM.', ok: false, n: 'Capacity grows going down.' },
              { t: 'The SSD loses the data when the power goes off.', ok: false, n: 'The SSD is non-volatile. RAM is the volatile one.' },
              { t: 'Access time grows when data moves from RAM to an SSD.', ok: true, n: 'Slower access is the one thing that gets worse.' },
              'Cost and speed move together. Access time moves the opposite way.',
              { t: 'Answer: <b>access time</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'Volatile or non-volatile?', say: 'Volatile memory loses its data when the power goes off. Sort each one.', w: { type: 'sort', buckets: ['Volatile', 'Non-volatile'], ask: 'Does it lose data without power?', items: [
            { t: 'DRAM (main memory)', b: 0, why: 'All RAM is volatile.' },
            { t: 'Cache memory', b: 0, why: 'Cache is SRAM. SRAM is RAM too, so it is volatile, even though it is fast.' },
            { t: 'CPU registers', b: 0, why: 'They hold data only while the CPU works.' },
            { t: 'ROM', b: 1, why: 'It keeps the start-up routine with no power.' },
            { t: 'PROM', b: 1, why: 'A kind of ROM: it keeps data without power.' },
            { t: 'SSD', b: 1, why: 'Flash storage. Secondary storage is non-volatile.' },
            { t: 'Blu-ray disc', b: 1, why: 'Optical storage keeps data without power.' },
          ] } },
          { kind: 'check', h: 'The flash memory in a pen drive or a smartphone is a form of:', opts: ['EEPROM', 'DRAM', 'SRAM', 'Cache memory'], ans: 0, trap: 1,
            trapWhy: 'Phones also have DRAM as their working memory. But DRAM is volatile; flash keeps your photos with no power, so it is a kind of ROM.',
            work: [
              { t: 'Flash keeps data when the power is off.', n: 'So it must be non-volatile.' },
              { t: 'Flash is a form of DRAM, SRAM or cache.', ok: false, n: 'All three are volatile. They lose data without power.' },
              { t: 'Flash is a form of EEPROM (Electrically Erasable Programmable ROM).', ok: true, n: 'Non-volatile, and it can be rewritten.' },
              { t: 'Answer: <b>EEPROM</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Primary: registers, cache, RAM, ROM. Secondary: SSD, HDD, CD/DVD/Blu-ray, pen drive, tape. Cache is primary, not secondary.',
            'RAM: volatile, read and write, running programs. ROM: non-volatile, read only, start-up routine (BIOS).',
            'DRAM: capacitors, needs refreshing, cheaper, main memory. SRAM: flip-flops, faster, costlier, cache. Flash = EEPROM.',
            'Virtual memory = part of the disk used as "an illusion of an extremely large main memory". Defragmentation joins scattered file parts.'] },
        ],
      },
      {
        id: 'units-bases', title: 'Data units and number bases', line: 'Units grow by <em>1024</em>. In a base, each place is worth <em>base × the next one</em>.',
        say: 'A bit is a binary digit, the smallest unit. 8 bits make a byte, which stores one character. Each bigger unit is 1024 times the one before. Number bases work the same way: in base 2 each place is worth twice the next.',
        preview: { type: 'ictBase', v: 178.5, base: 2 },
        screens: [
          { kind: 'explore', h: 'Climb the data units.', say: 'Move the slider. Most NTA keys use the binary value (1024). One question in June 2026 used the SI value (10ⁿ), so learn both.',
            w: { type: 'steps', items: [
              { k: 'bit', t: 'Bit', d: 'Binary digit: 0 or 1. The smallest unit a computer processes.' },
              { k: 'nibble', t: 'Nibble', d: '4 bits.' },
              { k: 'byte', t: 'Byte', d: '8 bits. It stores one character.' },
              { k: 'KB', t: 'Kilobyte (KB)', tag: '2¹⁰ = 1024 bytes', d: 'SI value: 10³ bytes.' },
              { k: 'MB', t: 'Megabyte (MB)', tag: '2²⁰ bytes = 1024 KB', d: 'SI value: 10⁶ bytes.' },
              { k: 'GB', t: 'Gigabyte (GB)', tag: '2³⁰ bytes = 1024 MB', d: 'SI value: 10⁹ bytes. One billion characters ≈ 1 GB.' },
              { k: 'TB', t: 'Terabyte (TB)', tag: '2⁴⁰ bytes = 1024 GB', d: 'SI value: 10¹² bytes. Also 1024 × 1024 × 1024 KB.' },
              { k: 'PB', t: 'Petabyte (PB)', tag: '2⁵⁰ bytes = 1024 TB', d: 'SI value: 10¹⁵ bytes. Then EB, ZB, YB.' },
            ] } },
          { kind: 'check', h: 'A 64 GB memory card stores photos of 6 MB each. How many whole photos fit? (Take 1 GB = 1024 MB.)', opts: ['10,922', '10,666', '384', '65,536'], ans: 0, trap: 1,
            trapWhy: '10,666 uses 1 GB = 1000 MB. The question fixes 1 GB = 1024 MB.',
            work: [
              { t: 'Put both sizes in the same unit: MB.', n: 'You cannot divide GB by MB directly.' },
              { t: '64 GB = 64 × 1024 MB = 65,536 MB.', n: '' },
              { t: '65,536 ÷ 6 = 10,922.67.', n: 'Divide by the size of one photo.' },
              { t: 'Only whole photos fit, so 10,922.', ok: true, n: 'Round down: a part photo cannot be saved.' },
              { t: 'The card holds 65,536 photos.', ok: false, n: '65,536 is the card size in MB, not a count of photos.' },
              { t: 'The card holds 10,666 photos.', ok: false, n: '1 GB = 1000 MB gives 64,000 ÷ 6 = 10,666.' },
              { t: 'The card holds 384 photos.', ok: false, n: '64 × 6 multiplies instead of dividing.' },
              { t: 'Answer: <b>10,922</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'Play with place values.', say: 'Tap any digit to change it. Switch the base with the buttons: the value stays the same, but its digits change. The chips show the same value in every base.',
            w: { type: 'ictBase', v: 99.75, base: 16 } },
          { kind: 'check', h: 'What is (1011.11)₂ in decimal?', opts: ['11.75', '11.3', '13.75', '11.5'], ans: 0, trap: 1,
            trapWhy: '11.3 reads the fraction ".11" as the binary number 11 = 3. But fraction places are worth ½, ¼, ... not 1, 2.',
            work: [
              { t: 'Integer part: 1×8 + 0×4 + 1×2 + 1×1 = 11.', n: 'Place values 8, 4, 2, 1.' },
              { t: 'Fraction part: 1×½ + 1×¼ = 0.75.', n: 'Place values after the point: 0.5, 0.25.' },
              { t: 'Total: 11 + 0.75 = 11.75.', ok: true, n: '' },
              { t: '(1011.11)₂ = 11.3.', ok: false, n: 'This reads ".11" as the binary number 11 = 3. The places are ½ and ¼.' },
              { t: '(1011.11)₂ = 11.5.', ok: false, n: 'This counts the ½ place and drops the ¼ place.' },
              { t: '(1011.11)₂ = 13.75.', ok: false, n: 'This reads the integer bits as 1101.' },
              { t: 'Answer: <b>11.75</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'bit < nibble (4) < byte (8) < KB < MB < GB < TB < PB < EB < ZB < YB. KB = 2¹⁰ bytes (SI: 10³).',
            'Download time = size in bits ÷ speed in bits per second. MB × 8 = Mb. Files on a device: same unit, then divide.',
            'Base 2 (0–1), 8 (0–7), 10 (0–9), 16 (0–9, A–F). Group bits: 3 for octal, 4 for hex, 2 for base 4.',
            'Decimal → base: divide again and again, read remainders bottom-up. Fraction → binary: multiply by 2, read top-down.',
            "2's complement: invert every bit, then add 1. −15 → 11110001."] },
        ],
      },
      {
        id: 'generations', title: 'Generations and history', line: 'Each generation has <em>one key technology</em>: tube, transistor, IC, microprocessor, AI.',
        say: 'Computers grew smaller and faster as the key part changed. Vacuum tubes gave way to transistors, then to integrated circuits, then to the microprocessor. The fifth generation is about AI.',
        preview: { type: 'steps', items: [
          { k: '1st', t: 'First: vacuum tubes', tag: '1940–1956', d: 'Machine language; huge and hot. ENIAC, EDVAC, UNIVAC I, IBM 701.' },
          { k: '2nd', t: 'Second: transistors', tag: '1956–1963', d: 'Assembly language; FORTRAN, COBOL. IBM 1401.' },
          { k: '3rd', t: 'Third: integrated circuits', tag: '1964–1971', d: 'Keyboards, monitors, operating systems. IBM System/360.' },
          { k: '4th', t: 'Fourth: microprocessor (VLSI)', tag: '1971–present', d: 'Personal computers. Intel 4004 (1971), IBM PC (1981).' },
          { k: '5th', t: 'Fifth: AI', tag: 'Present and future', tagc: 'green', d: 'AI, ULSI, parallel processing, natural language.' },
        ] },
        screens: [
          { kind: 'explore', h: 'Step through the five generations.', say: 'Move the slider. Memory aid: <b>T</b>ubes, <b>T</b>ransistors, <b>I</b>Cs, <b>M</b>icroprocessors, <b>A</b>I: "Two Tiny Ideas Make AI".',
            w: { type: 'steps', items: [
              { k: '1st', t: 'First: vacuum tubes', tag: '1940–1956', d: 'Machine language; huge and hot. ENIAC, EDVAC, UNIVAC I, IBM 701.' },
              { k: '2nd', t: 'Second: transistors', tag: '1956–1963', d: 'Assembly language; FORTRAN, COBOL. IBM 1401. The transistor came from Bell Labs in 1947.' },
              { k: '3rd', t: 'Third: integrated circuits (IC)', tag: '1964–1971', d: 'Keyboards, monitors, operating systems, multiprogramming. IBM System/360.' },
              { k: '4th', t: 'Fourth: microprocessor (VLSI)', tag: '1971–present', d: 'Personal computers. Intel 4004 (1971), IBM PC (1981).' },
              { k: '5th', t: 'Fifth: AI', tag: 'Present and future', tagc: 'green', d: 'AI, ULSI, parallel processing, natural language, quantum computing.' },
            ] } },
          { kind: 'check', h: 'The IBM System/360 (1964) belongs to which generation?', opts: ['Third', 'Second', 'Fourth', 'First'], ans: 0, trap: 2,
            trapWhy: 'The fourth generation starts with the microprocessor in 1971. The System/360 came before that and used integrated circuits.',
            work: [
              { t: 'Fix the date: 1964.', n: '' },
              { t: 'A 1964 machine is first generation (1940–1956).', ok: false, n: 'That period ended eight years earlier.' },
              { t: 'A 1964 machine is second generation (1956–1963).', ok: false, n: 'That period ends just before 1964.' },
              { t: 'A 1964 machine is fourth generation (1971 onwards).', ok: false, n: 'The microprocessor came seven years later.' },
              { t: 'A 1964 machine is third generation (1964–1971, integrated circuits).', ok: true, n: 'The System/360 is the standard example.' },
              { t: 'Answer: <b>third</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'People and firsts.', say: 'Say the answer in your head, then tap the card.', w: { type: 'flip', cards: [
            { f: 'Blaise Pascal', b: 'Pascaline (1642): a mechanical adding machine.' },
            { f: 'Charles Babbage', b: '"Father of the computer". Difference Engine (1822); Analytical Engine designed (1837).' },
            { f: 'Ada Lovelace', b: 'The first programmer.' },
            { f: 'Herman Hollerith', b: 'Punched-card tabulator for the 1890 US census. His firm became IBM (1924).' },
            { f: 'Eckert and Mauchly', b: 'ENIAC (1945–46): Electronic Numerical Integrator and Computer.' },
            { f: 'Douglas Engelbart', b: 'Invented the computer mouse (1960s).' },
            { f: 'Gordon Moore', b: 'Moore\'s Law (1965): transistors on a chip double about every two years.' },
            { f: 'Tim Berners-Lee', b: 'Proposed the WWW at CERN (1989–90).' },
            { f: 'HEC-2M / TIFRAC', b: 'HEC-2M (ISI Kolkata, 1956): first computer in India. TIFRAC (TIFR, 1960): first built in India.' },
            { f: 'Backus / Ritchie', b: 'FORTRAN (1957, John Backus, IBM) / C (1972, Dennis Ritchie, Bell Labs).' },
          ] } },
          { kind: 'check', h: 'Which pair of computer class and example is correct?', opts: ['Supercomputer – PARAM Rudra', 'Supercomputer – IBM z-series', 'Mainframe – AIRAWAT', 'Minicomputer – a laptop'], ans: 0, trap: 1,
            trapWhy: 'IBM z-series machines are big and powerful, so "supercomputer" sounds right. But they are mainframes: many users at once.',
            work: [
              { t: 'IBM z-series is a supercomputer.', ok: false, n: 'It is a mainframe, like the IBM S/390.' },
              { t: 'AIRAWAT is a mainframe.', ok: false, n: 'AIRAWAT is India\'s AI supercomputer.' },
              { t: 'A laptop is a minicomputer.', ok: false, n: 'A laptop is a microcomputer, for personal use.' },
              { t: 'PARAM Rudra (2024) is a supercomputer.', ok: true, n: 'The PARAM line comes from C-DAC.' },
              { t: 'Answer: <b>Supercomputer – PARAM Rudra</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Vacuum tubes → transistors → ICs → microprocessor (VLSI) → AI.',
            'Power: supercomputer (CRAY-1, PARAM, AIRAWAT) > mainframe (IBM S/390, z-series) > minicomputer (PDP-11) > microcomputer (IBM PC). Size: tablet < laptop < desktop < minicomputer.',
            'Mark I (1937–44), ENIAC (1945–46), UNIVAC I (1951), IBM 701 (1952), IBM 650 (1953), Intel 4004 (1971), IBM PC (1981).',
            'Von Neumann: one memory for program and data. Harvard: separate memories. ASCII: 7 bits, 128 characters. Unicode: all scripts.'] },
        ],
      },
    ],
    patterns: [
      {
        id: 'match-registers', title: 'Match list: CPU registers',
        q: lnML('Match List I (register) with List II (what it holds).', ['Accumulator', 'Memory Data Register (MDR)', 'Status (flags) register', 'Stack pointer'], ['Flags such as zero, carry and sign, set by the last ALU operation', 'The address of the top of the stack in memory', 'The result of an ALU operation', 'The data word that just came from memory or goes to memory'], 'Register', 'Holds'),
        opts: ['A-III, B-IV, C-I, D-II', 'A-I, B-IV, C-III, D-II', 'A-III, B-II, C-I, D-IV', 'A-IV, B-III, C-I, D-II'], ans: 0, trap: 1,
        trapWhy: 'This option swaps the accumulator and the status register. Both are linked with the ALU, but the accumulator holds the result itself.',
        steps: [
          { h: 'Fix the pairs you are surest of', work: [
            { t: 'The MDR holds the data word going to or from memory.', ok: true, n: '"Data" is in its name. So B-IV.' },
            { t: 'Cross out the options with B-II and B-III.', n: '"A-III, B-II, C-I, D-IV" and "A-IV, B-III, C-I, D-II" go.' },
            { t: 'The stack pointer holds the address of the top of the stack.', ok: true, n: 'It "points" to the stack. So D-II.' },
          ] },
          { h: 'Decide the two ALU registers', work: [
            { t: 'The two options left differ only in A and C.', n: 'Both of these registers get something from the ALU.' },
            { t: 'Accumulator: the result of the ALU operation.', ok: true, n: 'The number itself. So A-III.' },
            { t: 'Status register: flags that describe the result (zero, carry, sign).', ok: true, n: 'Facts about the result, not the result. So C-I.' },
            { t: 'The accumulator holds the flags and the status register holds the result (A-I, C-III).', ok: false, n: 'This swaps the result and the flags.' },
            { t: 'Answer: <b>A-III, B-IV, C-I, D-II</b>.', n: '' },
          ], w: { type: 'match', lt: 'Register', rt: 'Holds', left: ['Accumulator', 'Memory Data Register (MDR)', 'Status (flags) register', 'Stack pointer'], right: ['Result of an ALU operation', 'Data word to or from memory', 'Flags: zero, carry, sign', 'Address of the top of the stack'] } },
        ],
        idea: 'Fix the pairs you are sure of, cross out, then decide only the pairs where the options still differ.',
        shortcut: 'Sure pair → cross out → compare the two options left',
        trapNote: 'Two items that look alike (two ALU registers) are where the trap option swaps. Decide that pair by its exact job.',
      },
      {
        id: 'sequence-bases', title: 'Sequence: numbers in mixed bases',
        q: lnST('Convert to decimal and arrange in DESCENDING order (the subscript is the base):', ['(1210)₄', '(1100011.1)₂', '(143)₈', '(63.C)₁₆']),
        opts: ['A, D, B, C', 'A, B, D, C', 'D, A, B, C', 'A, D, C, B'], ans: 0, trap: 1,
        trapWhy: 'This order comes from reading ".C" in hex as 0.12. But C = 12 in the first fraction place means 12/16 = 0.75.',
        steps: [
          { h: 'Convert the two numbers without a fraction', work: [
            { t: 'A = (1210)₄ = 1×64 + 2×16 + 1×4 + 0×1.', n: 'Base-4 places: 64, 16, 4, 1.' },
            { t: 'A = 64 + 32 + 4 = 100.', n: '' },
            { t: 'C = (143)₈ = 1×64 + 4×8 + 3×1.', n: 'Octal places: 64, 8, 1.' },
            { t: 'C = 64 + 32 + 3 = 99.', n: '' },
          ] },
          { h: 'Convert the two numbers with a fraction', work: [
            { t: 'B = (1100011.1)₂: integer bits 64 + 32 + 2 + 1 = 99.', n: 'Binary places: 64, 32, 16, 8, 4, 2, 1.' },
            { t: 'Fraction .1₂ = ½ = 0.5. So B = 99.5.', n: 'Do not drop the fraction.' },
            { t: 'D = (63.C)₁₆: integer 6×16 + 3 = 99.', n: 'Hex places: 16, 1.' },
            { t: 'Fraction .C₁₆ = 12 ÷ 16 = 0.75. So D = 99.75.', n: '' },
          ], w: { type: 'ictBase', v: 99.75, base: 16 } },
          { h: 'Order them', work: [
            { t: 'A = 100, D = 99.75, B = 99.5, C = 99.', n: 'All four lie within 1 of each other.' },
            { t: 'Descending: A, D, B, C.', ok: true, n: '' },
            { t: 'B is larger than D (as "A, B, D, C" needs).', ok: false, n: '99.5 < 99.75.' },
            { t: 'D is larger than A (as "D, A, B, C" needs).', ok: false, n: '99.75 < 100.' },
            { t: 'C is larger than B (as "A, D, C, B" needs).', ok: false, n: '99 < 99.5.' },
            { t: 'Answer: <b>A, D, B, C</b>.', n: '' },
          ] },
        ],
        idea: 'NTA keeps the four values within 1 or 2 of each other. Convert every number fully, including the fraction.',
        shortcut: 'Place values → integer part → fraction part (½, ¼ … or /8, /16) → order',
        trapNote: 'A fraction digit in base b is worth digit ÷ b, not "point digit" in decimal.',
      },
      {
        id: 'assertion', title: 'Assertion and reason',
        q: 'Assertion (A): DRAM must be refreshed again and again while the computer is on.<br>Reason (R): DRAM stores each bit as a charge on a capacitor, and the charge slowly leaks away.',
        opts: AR, ans: 0, trap: 1,
        trapWhy: 'R is not just a true fact beside A. The leak is the very reason the refresh is needed. So R explains A.',
        steps: [
          { h: 'Test A alone', work: [
            { t: 'A: DRAM must be refreshed.', ok: true, n: 'This is why it is called "dynamic" RAM.' },
          ] },
          { h: 'Test R alone', work: [
            { t: 'R: DRAM stores each bit as a charge on a capacitor, which leaks.', ok: true, n: 'SRAM uses flip-flops instead, so it needs no refresh.' },
          ] },
          { h: 'Ask: is A true BECAUSE of R?', work: [
            { t: 'Read it as: "DRAM needs refreshing because its capacitor charge leaks."', ok: true, n: 'The refresh puts back the charge before the bit is lost.' },
            { t: 'So R is the correct explanation of A.', ok: true, n: 'The other three choices need A or R false, or no cause.' },
            'DRAM is still the usual main memory because it is cheaper than SRAM.',
            { t: 'Answer: <b>Both A and R are true, and R is the correct explanation of A</b>.', n: '' },
          ] },
        ],
        idea: 'Test A, then R, each on its own. If both are true, join them with "because" and see if the reason gives the cause.',
        shortcut: 'Is A true? → Is R true? → Does "A because R" make sense?',
        trapNote: 'Do not choose "not the correct explanation" by habit. When R names the mechanism behind A, R explains A.',
      },
      {
        id: 'statements', title: 'Which statements are correct?',
        q: lnST('Which of the statements are correct?', ['The bootstrap loader loads the operating system from secondary storage into RAM.', 'The operating system runs the POST after it has loaded.', 'CMOS is a small battery-powered memory that keeps the date and time.', 'Disk defragmentation joins the scattered parts of files into contiguous blocks.', 'The MDR holds the address of the memory location being read or written.']),
        opts: ['A, C and D only', 'A, B, C and D only', 'C, D and E only', 'A and E only'], ans: 0, trap: 1,
        trapWhy: 'B is the trap. The POST is a self-test that the BIOS runs at switch-on, before the operating system is loaded.',
        steps: [
          { h: 'Find the false statements', work: [
            { t: 'B: the OS runs the POST after it has loaded.', ok: false, n: 'The BIOS runs the POST first. Only then does the bootstrap loader load the OS.' },
            { t: 'Cross out the option with B.', n: '"A, B, C and D only" goes.' },
            { t: 'E: the MDR holds the memory address.', ok: false, n: 'The MAR holds the address. The MDR holds the data word.' },
            { t: 'Cross out every option with E.', n: '"C, D and E only" and "A and E only" go.' },
          ] },
          { h: 'Confirm what is left', work: [
            { t: 'A: the bootstrap loader puts the OS into RAM.', ok: true, n: 'The last step of start-up.' },
            { t: 'C: CMOS keeps date, time and BIOS settings.', ok: true, n: 'A small battery powers it.' },
            { t: 'D: defragmentation makes file parts contiguous.', ok: true, n: 'NTA\'s false version says the opposite.' },
            { t: 'Answer: <b>A, C and D only</b>.', n: '' },
          ] },
        ],
        idea: 'Find one false statement first. It crosses out every option that contains it.',
        shortcut: '1 false statement → cross out every option that has it',
        trapNote: 'Start-up order: BIOS → POST → bootstrap loader → OS. The OS cannot test the hardware it needs to load.',
      },
      {
        id: 'not-matched', title: 'Which pair is NOT correct?',
        q: 'Which pair of computer generation and key technology is NOT correctly matched?',
        opts: ['First generation – vacuum tubes', 'Second generation – integrated circuits', 'Fourth generation – microprocessor (VLSI)', 'Fifth generation – AI and parallel processing'], ans: 1, trap: 3,
        trapWhy: 'The fifth generation sounds vague, but AI and parallel processing are its key features. It is a correct pair.',
        steps: [
          { h: 'Test each pair', work: [
            { t: 'First – vacuum tubes.', ok: true, n: 'ENIAC, UNIVAC I.' },
            { t: 'Fourth – microprocessor (VLSI).', ok: true, n: 'Intel 4004, 1971.' },
            { t: 'Fifth – AI and parallel processing.', ok: true, n: 'Also ULSI and natural language.' },
            { t: 'Second – integrated circuits.', ok: false, n: 'The second generation used transistors. ICs are the third.' },
            { t: 'Answer: <b>Second generation – integrated circuits</b>.', n: 'This pair is wrong, so it is the answer.' },
          ], w: { type: 'steps', items: [
            { k: '1st', t: 'First', tag: 'Vacuum tubes', d: '1940–1956.' },
            { k: '2nd', t: 'Second', tag: 'Transistors', d: '1956–1963.' },
            { k: '3rd', t: 'Third', tag: 'Integrated circuits', d: '1964–1971.' },
            { k: '4th', t: 'Fourth', tag: 'Microprocessor (VLSI)', d: '1971–present.' },
            { k: '5th', t: 'Fifth', tag: 'AI, ULSI, parallel processing', tagc: 'green', d: 'Present and future.' },
          ] } },
        ],
        idea: 'In a NOT question, mark each pair true or false. The one false pair is the answer.',
        shortcut: 'Tube → transistor → IC → microprocessor → AI; find the pair one step out of place',
        trapNote: 'A wrong pair is often shifted by one generation. Check the order, not just the words.',
      },
    ],
    practice: [
      { q: 'A 150 MB file is downloaded on a 24 Mbps connection. About how long does it take?', opts: ['50 seconds', '6.25 seconds', '1,200 seconds', '28,800 seconds'], ans: 0, trap: 1,
        trapWhy: '6.25 s is 150 ÷ 24: it divides megabytes by megabits per second and forgets × 8.',
        work: [
          { t: 'Speed is in megabits (Mb); size is in megabytes (MB).', n: 'MB ≠ Mb.' },
          { t: '150 MB × 8 = 1,200 Mb.', n: '1 byte = 8 bits.' },
          { t: '1,200 ÷ 24 = 50 seconds.', ok: true, n: 'Bits ÷ bits per second.' },
          { t: 'The download takes 6.25 seconds.', ok: false, n: '150 ÷ 24 forgets × 8.' },
          { t: 'The download takes 1,200 seconds.', ok: false, n: '1,200 is the size in megabits. It is not yet divided by the speed.' },
          { t: 'The download takes 28,800 seconds.', ok: false, n: '1,200 × 24 multiplies by the speed instead of dividing.' },
          { t: 'Answer: <b>50 seconds</b>.', n: '' },
        ] },
      { q: 'A camera records a lecture at 48 MB per minute. How many minutes of video fit on a 6 GB card? (Take 1 GB = 1024 MB.)', opts: ['128 minutes', '125 minutes', '0.125 minutes', '6,144 minutes'], ans: 0, trap: 1,
        trapWhy: '125 minutes uses 1 GB = 1000 MB. The question fixes 1 GB = 1024 MB.',
        work: [
          { t: '6 GB = 6 × 1024 MB = 6,144 MB.', n: 'Put both sizes in MB first.' },
          { t: '6,144 ÷ 48 = 128 minutes.', ok: true, n: 'Card size ÷ size of one minute.' },
          'Check: 128 × 48 = 6,144 MB. So 128 minutes is 2 hours 8 minutes.',
          { t: '125 minutes fit.', ok: false, n: '1 GB = 1000 MB gives 6,000 ÷ 48 = 125.' },
          { t: '0.125 minutes fit.', ok: false, n: '6 ÷ 48 divides GB by MB without converting.' },
          { t: '6,144 minutes fit.', ok: false, n: '6,144 is the card size in MB, not a number of minutes.' },
          { t: 'Answer: <b>128 minutes</b>.', n: '' },
        ] },
      { q: 'What is (2A)₁₆ + (1F)₁₆, written in hexadecimal?', opts: ['(49)₁₆', '(73)₁₆', '(39)₁₆', '(4A)₁₆'], ans: 0, trap: 1,
        trapWhy: '73 is the sum in decimal. The question asks for the answer back in hexadecimal.',
        work: [
          { t: '(2A)₁₆ = 2×16 + 10 = 42.', n: 'A = 10.' },
          { t: '(1F)₁₆ = 1×16 + 15 = 31.', n: 'F = 15.' },
          { t: '42 + 31 = 73.', n: 'Now convert back to hex.' },
          { t: '73 = 4×16 + 9, so (49)₁₆.', ok: true, n: '73 ÷ 16 = 4 remainder 9.' },
          { t: 'The sum is (73)₁₆.', ok: false, n: 'This leaves the sum in decimal. (73)₁₆ = 115.' },
          { t: 'The sum is (39)₁₆.', ok: false, n: 'This forgets the carry from A + F = 25 = 16 + 9.' },
          { t: 'The sum is (4A)₁₆.', ok: false, n: '(4A)₁₆ = 74, one more than the sum.' },
          { t: 'Answer: <b>(49)₁₆</b>.', n: '' },
        ] },
      { html: true, q: lnML('Match List I (computer) with List II (generation).', ['IBM 1401', 'UNIVAC I', 'IBM PC', 'IBM System/360'], ['First (vacuum tubes)', 'Second (transistors)', 'Third (integrated circuits)', 'Fourth (microprocessor)'], 'Computer', 'Generation'),
        opts: ['A-II, B-I, C-IV, D-III', 'A-I, B-II, C-IV, D-III', 'A-II, B-I, C-III, D-IV', 'A-III, B-I, C-IV, D-II'], ans: 0, trap: 1,
        trapWhy: 'This option swaps the IBM 1401 and UNIVAC I. UNIVAC I (1951) used vacuum tubes; the 1401 is the transistor example.',
        work: [
          { t: 'IBM PC (1981) – fourth (C-IV).', ok: true, n: 'Microprocessor. Cross out the option with C-III.' },
          { t: 'IBM System/360 (1964) – third (D-III).', ok: true, n: 'ICs. Cross out the option with D-II.' },
          { t: 'UNIVAC I (1951) – first (B-I).', ok: true, n: 'Vacuum tubes. Cross out the option with B-II.' },
          { t: 'IBM 1401 – second (A-II).', ok: true, n: 'Transistors.' },
          { t: 'Answer: <b>A-II, B-I, C-IV, D-III</b>.', n: '' },
        ] },
      { q: 'The first computer installed in India, at ISI Kolkata in 1956, was the:', opts: ['HEC-2M', 'TIFRAC', 'PARAM 8000', 'ENIAC'], ans: 0, trap: 1,
        trapWhy: 'TIFRAC (1960) was the first computer BUILT in India. The first one installed was the HEC-2M.',
        work: [
          { t: 'The HEC-2M was installed at ISI Kolkata in 1956.', ok: true, n: 'The first computer in India.' },
          { t: 'TIFRAC was the first computer installed in India.', ok: false, n: 'TIFRAC (TIFR, 1960) was the first BUILT in India, four years later.' },
          { t: 'PARAM 8000 was the first computer installed in India.', ok: false, n: 'It is a C-DAC supercomputer from 1991.' },
          { t: 'ENIAC was installed in India.', ok: false, n: 'ENIAC was at the University of Pennsylvania, USA.' },
          { t: 'Answer: <b>HEC-2M</b>.', n: '' },
        ] },
      { q: 'Standard ASCII codes each character with:', opts: ['7 bits, so 128 characters', '8 bits, so 256 characters', '16 bits, so all scripts', '4 bits, so 16 characters'], ans: 0, trap: 1,
        trapWhy: '8 bits is extended ASCII and EBCDIC. Standard ASCII uses 7 bits.',
        work: [
          { t: 'Standard ASCII uses 7 bits: 2⁷ = 128 characters.', ok: true, n: '' },
          { t: 'Standard ASCII uses 8 bits.', ok: false, n: 'That is extended ASCII and EBCDIC (IBM mainframes).' },
          { t: 'Standard ASCII uses 16 bits for all scripts.', ok: false, n: 'That describes Unicode (UTF-16).' },
          { t: 'Standard ASCII uses 4 bits.', ok: false, n: 'BCD uses 4 bits per decimal digit.' },
          { t: 'Answer: <b>7 bits, so 128 characters</b>.', n: '' },
        ] },
      { q: 'An OLED screen does not need a backlight because:', opts: ['Each pixel makes its own light', 'Its liquid crystals glow when current flows', 'It reflects the light of the room', 'It uses a cathode ray tube'], ans: 0, trap: 1,
        trapWhy: 'Liquid crystals are in an LCD, and an LCD needs a backlight. OLED pixels are organic diodes that emit light.',
        work: [
          { t: 'OLED = Organic Light-Emitting Diode.', n: 'The name says it: the diode emits light.' },
          { t: 'Each OLED pixel makes its own light.', ok: true, n: 'So no backlight is needed.' },
          { t: 'OLED uses liquid crystals that glow.', ok: false, n: 'Liquid crystals belong to an LCD, which needs a backlight.' },
          { t: 'OLED reflects the light of the room.', ok: false, n: 'It emits light; it does not depend on room light.' },
          { t: 'OLED uses a cathode ray tube.', ok: false, n: 'A CRT is a different, older display.' },
          'No backlight also makes OLED thinner and lighter, with less power and heat.',
          { t: 'Answer: <b>each pixel makes its own light</b>.', n: '' },
        ] },
      { html: true, q: lnST('Which of the statements are correct?', ['The von Neumann architecture keeps the program and the data in one memory.', 'The Harvard architecture has separate memories for instructions and data.', 'Pipelining overlaps the fetch, decode and execute of different instructions.', 'RISC-V is a closed instruction set that needs a royalty for each chip.']),
        opts: ['A, B and C only', 'A, B, C and D', 'A and B only', 'B, C and D only'], ans: 0, trap: 1,
        trapWhy: 'D is false. RISC-V is open and royalty-free; that is why Indian chips such as SHAKTI and VEGA use it.',
        work: [
          { t: 'A: von Neumann = one memory for program and data.', ok: true, n: 'The stored-program concept (1945).' },
          { t: 'B: Harvard = separate memories.', ok: true, n: '' },
          { t: 'C: pipelining overlaps the steps of different instructions.', ok: true, n: '' },
          { t: 'D: RISC-V is closed and needs a royalty.', ok: false, n: 'It is open and royalty-free.' },
          { t: 'Cross out every option with D.', n: 'Two options go. "A and B only" misses the true C.' },
          { t: 'Answer: <b>A, B and C only</b>.', n: '' },
        ] },
      { ref: 'p1-2012-06-I-q028', trap: 0, trapWhy: '3 counts the decimal digits. But the computer stores the number in binary, and 999 needs more than 3 bits.', work: [
        { t: 'The largest 3-digit decimal number is 999.', n: 'So the bits must hold 1,000 values: 0 to 999.' },
        { t: 'b bits hold 2ᵇ different values.', n: '' },
        { t: '3, 5 or 8 bits are enough for 999.', ok: false, n: 'They hold at most 8, 32 and 256 values.' },
        { t: '9 bits (2⁹ = 512) are enough for 999.', ok: false, n: '512 < 1,000. Not an option either.' },
        { t: '10 bits (2¹⁰ = 1024) are enough for 999.', ok: true, n: '1024 ≥ 1,000.' },
        { t: 'Answer: <b>10</b>.', n: '' },
      ] },
      { ref: 'p1-2013-06-I-q039', trap: 0, trapWhy: 'Virtual memory is not real main memory. It is part of the disk that the system treats as if it were main memory.', work: [
        { t: 'Virtual memory uses part of the hard disk.', n: 'The disk is secondary storage.' },
        { t: 'The system treats that disk space as if it were main memory.', ok: true, n: 'So main memory only looks very large: an illusion.' },
        { t: 'Virtual memory is a real, extremely large main memory.', ok: false, n: 'The RAM stays the same size.' },
        { t: 'Virtual memory is an extremely large secondary memory.', ok: false, n: 'It borrows existing disk space to act as main memory. It adds no new storage.' },
        { t: 'Virtual memory is used only in supercomputers.', ok: false, n: 'Ordinary PCs use it too.' },
        { t: 'Answer: <b>an illusion of extremely large main memory</b>.', n: '' },
      ] },
      { ref: 'p1-2010-12-I-q031', trap: 1, trapWhy: '11110000 is only the 1\'s complement (invert). 2\'s complement then adds 1.', work: [
        { t: '+15 in 8 bits = 00001111.', n: '8 + 4 + 2 + 1.' },
        { t: 'Invert every bit: 11110000.', n: 'This is the 1\'s complement.' },
        { t: 'Add 1: 11110001.', ok: true, n: 'This is the 2\'s complement.' },
        { t: 'The 2\'s complement of −15 is 11110000.', ok: false, n: 'That is the 1\'s complement; the + 1 is missing.' },
        { t: 'The 2\'s complement of −15 is 10001111.', ok: false, n: 'That is sign-magnitude: sign bit 1, then 0001111 = 15.' },
        { t: 'None of the listed forms is right.', ok: false, n: '11110001 is listed.' },
        { t: 'Answer: <b>11110001</b>.', n: '' },
      ] },
      { ref: 'p1-2013-06-I-q035', trap: 0, trapWhy: 'A cluster is a GROUP of sectors. The track itself is divided into sectors.', work: [
        { t: 'Hard disk structure: platter → tracks → sectors.', n: '' },
        { t: 'A track is divided into sectors.', ok: true, n: '' },
        { t: 'A track is divided directly into clusters.', ok: false, n: 'A cluster is a group of sectors, one level above.' },
        { t: 'A track is divided into vectors.', ok: false, n: '"Vector" is not a part of a disk.' },
        { t: 'A track is divided into heads.', ok: false, n: 'Heads read and write the disk. They are not divisions of it.' },
        { t: 'Answer: <b>sectors</b>.', n: '' },
      ] },
    ],
    sheet: [
      ['CPU', 'ALU adds and compares; CU directs; registers are the fastest. Clock in GHz. Fetch → decode → execute → store. PC = next address; IR = current instruction; MAR = address; MDR = data; accumulator = ALU result.'],
      ['Start-up', 'Power on → BIOS (firmware in ROM) → POST → bootstrap loader puts the OS into RAM. CMOS (battery) keeps date and time.'],
      ['Processors', 'CISC many complex; RISC small, simple; EPIC Itanium; multicore. Von Neumann one memory; Harvard separate. Moore (1965): doubling about every 2 years. RISC-V open (SHAKTI, VEGA).'],
      ['Devices', 'Input: keyboard, mouse, light pen, scanner, mic, OCR, OMR, MICR, RFID. Output: monitor, printer, plotter, speaker, projector. Both: touchscreen. DVD-R, pen drive = storage.'],
      ['Memory', 'Primary: registers, cache, RAM, ROM. RAM volatile; ROM not. DRAM main; SRAM cache; flash = EEPROM. Virtual memory = illusion of large main memory. Programs run from RAM.'],
      ['Hierarchy', 'Registers → cache → RAM → SSD → HDD → optical → tape: cheaper per bit, slower, bigger. CD (700 MB) < DVD (4.7 GB) < Blu-ray (25 GB) < HDD. Track → sectors.'],
      ['Units', 'bit < nibble (4) < byte (8) < KB < MB < GB < TB < PB. KB = 2¹⁰ (SI 10³); GB ≈ one billion characters. Time = size × 8 ÷ speed. 3-digit number = 10 bits.'],
      ['Bases', '2, 8, 10, 16 (A–F = 10–15). Group 3 bits = octal, 4 = hex, 2 = base 4. .1₂ = 0.5, .11₂ = 0.75, .101₂ = 0.625, .C₁₆ = 0.75. 2\'s complement = invert + 1.'],
      ['Generations', 'Vacuum tube → transistor → IC → microprocessor (VLSI) → AI. Super > mainframe > mini > micro. ENIAC 1945–46; UNIVAC I 1951; Intel 4004 1971; IBM PC 1981.'],
      ['People', 'Babbage = Analytical Engine; Lovelace = first programmer; Engelbart = mouse; Berners-Lee = WWW; HEC-2M (1956) first in India; TIFRAC (1960) first built in India. ASCII 7 bits.'],
    ],
  });
})();
