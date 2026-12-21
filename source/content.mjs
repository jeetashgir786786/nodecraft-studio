// NodeCraft Studio: ALL the words on the website live in this file.
// After a change, run:  node source/build.mjs   (needs Node.js, nothing else to install)

export const site = {
  name: 'NodeCraft Studio',
  email: 'hello@nodecraftstudio.dev', // shown in the contact section; forwards to Jeetash's Gmail through Cloudflare
  url: 'https://nodecraftstudio.dev', // change this when you add your own domain (used for share previews)
  description: 'PCB design, embedded firmware (ESP32, STM32) and MATLAB/Simulink simulation services for startups, researchers and students worldwide. Based in Pakistan.',
  // Paste the Cloudflare Web Analytics token here to turn on visitor stats.
  analytics: '6ac5c01b71da4f30884ca4377ffb8669',
};

export const founders = {
  jeetash: {
    name: 'Jeetash Gir', role: 'Co-founder', phone: '923423234963', phoneText: '+92 342 3234963', email: 'jeetash786@gmail.com',
    linkedin: 'https://www.linkedin.com/in/jeetash-goswami-2b5830171/', img: 'founder-jeetash',
    bio: 'PCB design and embedded firmware on STM32 and ESP32, power electronics, motor control and deep learning. Studies electrical engineering at NUST and publishes his PCB design tooling as open source.',
    ask: 'Ask Jeetash about boards, firmware, AI and Ansys.',
  },
  fazal: {
    name: 'Fazal Muhammad', role: 'Co-founder', phone: '923133461042', phoneText: '+92 313 3461042', email: 'fazalfazalmohammad67@gmail.com',
    linkedin: 'https://www.linkedin.com/in/fazal-muhammad-b5619640b/', img: 'founder-fazal',
    bio: 'Electrical engineering consultant working in MATLAB/Simulink, power electronics, battery storage, renewable energy and control systems, with PCB and embedded design alongside. Also from NUST.',
    ask: 'Ask Fazal about simulation, solar, storage and control.',
  },
};

// Real client reviews. The section appears on the site as soon as this list has one.
// Only add what a client wrote and agreed to publish. Leave out any field they did not want shown.
// {
//   quote: 'What the client wrote, in their words',
//   name: 'Their name, or a description such as "Hardware startup founder"',
//   role: 'Their title',  company: 'Their company',  country: 'Their country',
//   project: 'What we did, e.g. 4-layer ESP32 board',
//   cat: 'pcb',          // pcb, matlab, firmware or ai: sets the colour
//   link: 'https://...', // optional, their LinkedIn
// },
export const reviews = [];


export const cats = {
  pcb: { name: 'PCB design', color: 'var(--mask)' },
  matlab: { name: 'MATLAB & Simulink', color: 'var(--blue)' },
  firmware: { name: 'Embedded & IoT', color: 'var(--orange)' },
  ai: { name: 'AI & software', color: 'var(--purple)' },
};

export const services = [
  { key: 'pcb', title: 'PCB design', text: 'Schematic, stack-up, placement, routing and a 3D model you can spin around before anything is made. You get the manufacturing files too: Gerbers, drill files, BOM and pick-and-place.', list: ['2-layer to multilayer boards', 'RF, antenna and USB layouts', 'Power and motor-drive boards', 'Review and repair of existing designs'] },
  { key: 'firmware', title: 'Embedded firmware and IoT', text: 'Code for the board, whether we designed it or you did. Sensors, motors, radios and the dashboard that shows what they are doing.', list: ['STM32, ESP32 and Arduino', 'Wi-Fi, BLE, LTE and 2.4 GHz links', 'Motor, servo and relay control', 'Bring-up and debugging'] },
  { key: 'matlab', title: 'MATLAB and Simulink', text: 'Models of converters, machines, microgrids and controllers, with the plots and the reasoning behind them, so you can defend every number.', list: ['Solar, wind, battery and EV systems', 'Inverters, PFC and DC-DC converters', 'Motor drives and control design', 'Power system faults and stability'] },
  { key: 'ai', title: 'AI, Ansys and CAD', text: 'Trained models for vision and energy data, electromagnetic simulation in Ansys Maxwell, and the mechanical parts that hold it all together.', list: ['Deep learning in Python', 'Satellite and sensor data', 'Ansys Maxwell motor simulation', 'CAD and engineering drawings'] },
];

export const tools = ['KiCad', 'Altium Designer', 'EasyEDA', 'MATLAB', 'Simulink', 'Simscape', 'PSIM', 'Ansys Maxwell', 'STM32', 'ESP32', 'Arduino', 'Python', 'Google Earth Engine', 'HOMER', 'PVsyst', 'AutoCAD'];

export const steps = [
  ['Send what you have', 'A sketch, a paper, a broken board or one sentence on WhatsApp. Rough is fine.'],
  ['Agree the scope', 'We reply with questions, then a written scope, a price and a delivery date. Nothing starts before you say yes.'],
  ['Watch it take shape', 'You see the schematic, layout or first simulation results while there is still time to change direction.'],
  ['Get the working files', 'Source files, outputs and a walkthrough, so you can build it, run it and explain it without us.'],
];

export const faq = [
  ['What do I need to send to get a price?', 'Tell us what it should do, when you need it, and share any files you already have. If something is missing, we ask.'],
  ['What files will I receive?', 'For a board: schematic, layout, 3D model, Gerbers, drill files, BOM and pick-and-place. For a simulation: the model, the scripts, the plots and notes on how it works. The exact list is written into the scope.'],
  ['Can you fix a design someone else made?', 'Yes. Send the files and describe what goes wrong. We review first and tell you what we found before changing anything.'],
  ['Is my project kept private?', 'Yes. We never show a client name, and client work goes on this site only with the identifying details removed. We can also work under your NDA.'],
  ['Do you help students?', 'Yes, with final-year projects and research. We build the model or hardware with you and explain it, so you understand the work you present. Please follow your university\'s rules on outside help.'],
  ['Can you get the boards made?', 'We prepare files ready for makers such as JLCPCB and guide you through the order. You pay the manufacturer directly.'],
];

// size of the story: one line (short), then why / what / outcome. specs = the facts table.
export const projects = [
  { slug: 'drone-flight-controller', cat: 'pcb', lead: 'jeetash', title: 'Flight controller on a 30 mm board', short: 'A 4-layer ESP32 drone controller with about 70 parts, routed to zero errors.',
    why: 'A small brushed drone leaves almost no room: motor drivers, motion sensor, USB-C, radio and power all share a board 30 mm on each side.',
    what: 'We built the board in KiCad with our own open-source design toolkit. It places the parts, routes the tracks, fans out the power planes, then checks the result against the schematic.',
    outcome: 'Every net is connected and the design-rule check reports no clearance errors. The matching 2-layer remote control was routed with the same toolkit, also with no errors.',
    specs: [['Size', '30 × 30 mm'], ['Layers', '4'], ['Parts', 'About 70'], ['Finest pitch', '0.5 mm motion sensor'], ['Unconnected nets', '0']], tools: ['KiCad', 'ESP32', 'Freerouting', 'JLCPCB files'],
    images: [['Angled 3D view of the flight controller with USB-C and motor pads'], ['Top view of the flight controller'], ['All copper layers of the flight controller in KiCad']] },
  { slug: 'motor-servo-controller', cat: 'pcb', lead: 'fazal', title: 'Four-channel motor and servo controller', short: 'One STM32 board that runs four motors, three servos and the sensors around them.',
    why: 'Robots often end up as a stack of separate driver boards and loose wires. The goal here was a single compact board that could go straight to assembly.',
    what: 'An STM32 in a 64-pin package drives four independent motor channels, each with its own protection and filtering. Servo, serial and sensor connectors sit along the edges, and a buck converter and linear regulator supply the rails.',
    outcome: 'The project went from schematic through layout to production and assembly files.',
    specs: [['Controller', 'STM32, LQFP64, 8 MHz crystal'], ['Motor channels', '4'], ['Servos', '2 PWM and 1 serial bus'], ['Ports', '2 × USART, 2 × I2C, SWD'], ['Protection', 'Reverse polarity, per-channel filtering']], tools: ['STM32', 'Schematic', 'PCB layout', 'Assembly files'],
    images: [['Angled 3D view of the blue motor controller board'], ['Top view with motor, servo and sensor connectors']] },
  { slug: 'solar-heat-island', cat: 'ai', lead: 'jeetash', title: 'Do solar farms heat the desert?', short: 'A neural network finds the panels from orbit, then physics measures the ground temperature.',
    why: 'Dark solar panels replace bright, reflective sand. To measure what that does to local temperature, you first have to find the panels, and ordinary colour-based methods confuse them with desert shadows.',
    what: 'With our co-researchers we trained a U-Net on Sentinel-2 images to map the panels, then pulled thermal and reflective bands from Landsat 8 and 9 through Google Earth Engine to calculate surface temperature and reflectivity.',
    outcome: 'Segmentation reached 94.75% validation accuracy. At one park in Pakistan the mean surface temperature was 57.24 °C as reflectivity fell from 0.35 to 0.19. A high-altitude park in China showed the opposite effect, a cool island at 36.66 °C.',
    specs: [['Model', 'U-Net segmentation'], ['Validation accuracy', '94.75%'], ['Satellites', 'Sentinel-2, Landsat 8 and 9'], ['Sites', 'Pakistan, India, China'], ['Output', 'Research paper']], tools: ['Python', 'Deep learning', 'Google Earth Engine', 'Remote sensing'],
    images: [['Vegetation map of a desert solar park, mostly orange with green at the edge'], ['Satellite photo with solar panel areas labelled in red'], ['Satellite image, true panel mask and the mask predicted by the network']] },
  { slug: 'high-gain-converter', cat: 'matlab', lead: 'jeetash', title: 'From 48 V to 400 V in one stage', short: 'A high-gain converter, and the solver fixes that let it simulate at all.',
    why: 'Lifting 48 V to a 400 V bus needs a gain of 8.33. A standard boost converter would run above 85% duty cycle, with the heat and losses that brings. The switched-capacitor version also crashes simulation solvers.',
    what: 'We derived the gain equation to find the working duty cycle, built the multi-switch converter in Simulink, then moved to a fixed-step solver and gave the capacitors realistic resistance so the spikes stayed finite.',
    outcome: 'The open-loop model runs stably in continuous conduction and settles close to the 400 V target under a 1 kW load.',
    specs: [['Input', '48 V'], ['Target output', '400 V'], ['Load', '1 kW resistive'], ['Duty cycle', '71.13%'], ['Solver step', '1e-7 s, fixed']], tools: ['MATLAB', 'Simulink', 'Simscape', 'Power electronics'],
    images: [['Simulink circuit of the high-gain converter'], ['Gain against duty cycle, with the required gain of 8.33 marked'], ['Scope trace of the output voltage rising and settling near 400 V']] },
  { slug: 'lte-iot-board', cat: 'pcb', lead: 'fazal', title: 'ESP32-S3 board with 4G LTE', short: 'Wi-Fi and Bluetooth up close, cellular when there is no network around.',
    why: 'Field devices for farming, tracking and remote monitoring need a local radio for setup and a cellular link for everything after that.',
    what: 'The board pairs an ESP32-S3 with an A7672S LTE module. It adds a SIM holder, USB-C, antenna connectors and a power stage sized for the modem.',
    outcome: 'A complete schematic, routed layout and 3D model of a development board for connected field devices.',
    specs: [['Processor', 'ESP32-S3'], ['Cellular', 'A7672S, 4G LTE'], ['Local radio', 'Wi-Fi and Bluetooth'], ['Power and data', 'USB-C, 12 V terminal'], ['Extras', 'SIM holder, boot and reset keys']], tools: ['KiCad', 'ESP32-S3', 'LTE', 'PCB layout'],
    images: [['Top 3D view of the green LTE board with ESP32 and SIM holder'], ['Copper layout with the antenna area kept clear']] },
  { slug: 'smart-helmet-interlock', cat: 'firmware', lead: 'jeetash', title: 'No helmet, no ignition', short: 'A motorcycle that will not start until the rider is wearing a helmet.',
    why: 'Helmet rules are easy to ignore. This industry-sponsored project asked for an interlock that is hard to bypass and keeps working in traffic.',
    what: 'Our team built two nodes: one inside the helmet that senses the wearer, and an ESP32 unit on the bike that switches the ignition coil. They talk over a low-latency 2.4 GHz link. A camera module checks for the helmet with a machine learning model, and a phone app shows live status over Bluetooth.',
    outcome: 'Without a helmet on, the engine does not start. The interlock works without the phone app, and the prototypes were shown to faculty reviewers.',
    specs: [['Nodes', 'Helmet unit and bike unit'], ['Controller', 'ESP32 with ESP32-CAM'], ['Link', '2.4 GHz, plus BLE to the phone'], ['Action', 'Relay on the ignition coil'], ['If the app is off', 'Still protects']], tools: ['ESP32', 'BLE', 'Machine learning', 'Hardware prototyping'],
    images: [['Six prototype smart helmets lined up on a meeting table']] },
  { slug: 'home-solar-battery', cat: 'matlab', lead: 'fazal', title: 'A home that rides through outages', short: 'Simulated day: 5 kW of solar, a 10 kWh battery and a two-hour power cut.',
    why: 'Power cuts and rising tariffs make home solar attractive, but only if the battery is sized and controlled properly.',
    what: 'We modelled the panels, the maximum power point tracker and the battery, then simulated 24 hours with clouds, heat losses and an evening outage. Solar feeds the load first, then the battery, then the grid.',
    outcome: 'The house covered 85.5% of its own demand and the daily bill fell from $3.80 to $0.25. The model also showed a limit: during the outage the battery ran down and 0.96 kWh went unserved, so backup needs its own sizing.',
    specs: [['Solar', '5 kWp'], ['Battery', '10 kWh, 20 to 90% charge window'], ['Tracker efficiency', '97.28%'], ['Solar against load', '25.8 kWh against 25.4 kWh'], ['Grid import', '3.7 kWh']], tools: ['MATLAB', 'MPPT', 'Energy management', 'Battery storage'],
    images: [['Three plots over 24 hours: power, battery charge and battery power, with the outage shaded'], ['Panel current and power curves at five light levels']] },
  { slug: 'rs232-relay-controller', cat: 'pcb', lead: 'fazal', title: 'Relay and lighting control board', short: 'Four relays, eight LED outputs and two serial ports, all on screw terminals.',
    why: 'Control cabinets need boards that an installer can wire without guessing.',
    what: 'Every field connection is a labelled pluggable terminal on the board edge. Relays sit together on one side, power conversion on the other, with serial ports and a battery-backed clock between them.',
    outcome: 'A finished layout and 3D model, ready to check against an enclosure.',
    specs: [['Relays', '4'], ['LED outputs', '8'], ['Infrared channels', '4'], ['Serial', '2 × RS232, DB9'], ['Clock backup', 'CR2032 cell']], tools: ['KiCad', 'Schematic', 'PCB layout', '3D model'],
    images: [['Angled 3D view of a dark green board with blue relays and green terminals']] },
  { slug: 'grid-forming-9-bus', cat: 'matlab', lead: 'jeetash', title: 'Swapping a generator for an inverter', short: 'An 85 MW machine in the IEEE 9-bus grid, replaced by a grid-forming inverter.',
    why: 'Studying grids with more renewables means replacing spinning generators with inverters. In Simulink the controller is pure maths and the grid is physical, and the two do not connect directly.',
    what: 'Starting from the standard IEEE 9-bus model, we removed the machine, exciter and governor, added a controlled voltage source as the bridge, and tuned the droop settings to match the original 85 MW, 13.8 kV base.',
    outcome: 'The simulation is stable and the load flow balances, which allows a like-for-like comparison with the original generator.',
    specs: [['Test grid', 'IEEE 9-bus, 230 kV'], ['Unit replaced', '85 MW at 13.8 kV'], ['Control', 'P-f and Q-V droop'], ['Interface', 'Controlled voltage source']], tools: ['MATLAB', 'Simulink', 'Simscape', 'Power systems'],
    images: [['IEEE 9-bus network in Simulink with voltages and power flows']] },
  { slug: 'dual-motor-controller', cat: 'pcb', lead: 'fazal', title: 'Dual three-phase motor controller', short: 'Six identical phase sections around one microcontroller, left and right.',
    why: 'Driving two three-phase motors from one board means repeating the same power section six times, without letting its noise reach the controller.',
    what: 'Each phase has its own fenced section on the left or right edge. The microcontroller and current sensing sit in the quiet middle, and the main supply enters at the top. A second, compact board handles extra inputs and communication.',
    outcome: 'Routed layouts for both boards, with 2D and 3D views for review.',
    specs: [['Motors', '2, three-phase'], ['Phase sections', '6'], ['Boards', 'Main board and compact companion'], ['Reviewed in', '2D and 3D']], tools: ['PCB layout', 'Motor drive', 'Microcontroller', 'Design review'],
    images: [['Top 3D view of the blue dual motor controller'], ['Copper layout with three phase sections on each side'], ['Layout of the compact companion board']] },
  { slug: 'din-rail-relay', cat: 'pcb', lead: 'jeetash', title: 'Eight relays in a DIN rail box', short: 'Mains on one side, logic on the other, and an enclosure that decides everything.',
    why: 'An 8-relay home automation board had to fit an AK-DR-105 DIN rail housing. Mains voltage and an ESP32 that close together invite arcing and interference.',
    what: 'We drew the enclosure limits in KiCad before routing anything, split the board into high-voltage and low-voltage zones, and put optocouplers between the microcontroller and the relays.',
    outcome: 'The board fitted the housing on the first build, and serial communication stayed stable during fast relay switching.',
    specs: [['Relays', '8'], ['Enclosure', 'AK-DR-105, DIN rail'], ['Controller', 'ESP32'], ['Isolation', 'Optocoupler on every channel'], ['Fit', 'First build']], tools: ['KiCad', 'ESP32', 'High-voltage spacing', 'Enclosure fit'],
    drawing: 'din', images: [['Drawing of the zone split: relays on the mains side, ESP32 on the logic side']] },
  { slug: 'pv-battery-charger', cat: 'matlab', lead: 'fazal', title: 'Solar battery charger, model to bench', short: 'Three-stage charging simulated first, then compared with real hardware.',
    why: 'A simulation is only useful if the bench agrees with it. This project put both side by side.',
    what: 'The model covers the solar array, DC-DC converter, PWM generation and a controller that steps through bulk, absorption and float charging.',
    outcome: 'Hardware measurements were compared with the simulated current limits, voltage steps and switching, which showed where practice moves away from the model.',
    specs: [['Charging stages', 'Bulk, absorption, float'], ['Battery', '48 V class'], ['Voltage steps tested', '54 V and 56.4 V'], ['Checked against', 'Hardware']], tools: ['MATLAB', 'Simulink', 'DC-DC converter', 'Hardware testing'],
    images: [['Simulink power stage with panel, converter and battery'], ['Signal filtering and controller block'], ['Ten plots from a charging test, including charge stage and duty cycle']] },
  { slug: 'wind-dashboard', cat: 'ai', lead: 'jeetash', title: 'Wind speed at any height', short: 'Drop a pin, type a turbine height, get wind speed and power density.',
    why: 'Public wind maps give speeds at fixed heights such as 10, 50 and 100 m. Our client needed 24 and 32 m, and wind does not rise in a straight line.',
    what: 'A Flask backend takes the reference wind speed for the location and applies the wind profile power law with the right terrain factor. The map interface is built with JavaScript and Leaflet, behind a login.',
    outcome: 'A private web tool that answers for any location and height the client enters.',
    specs: [['Input', 'Map pin and height in metres'], ['Output', 'Wind speed, power density'], ['Method', 'Wind profile power law'], ['Access', 'Private login']], tools: ['Python', 'Flask', 'JavaScript', 'Leaflet'],
    images: [['Dark dashboard with a map pin on the coast and calculated wind results']] },
  { slug: 'sensor-node', cat: 'pcb', lead: 'fazal', title: 'Pocket sensor node', short: 'Sound, light, storage and Wi-Fi on a board smaller than a playing card.',
    why: 'Data loggers need to listen, store and charge without growing into a box.',
    what: 'A microphone circuit, light sensor, flash memory and SD card slot share the board with a wireless module. The antenna hangs over the edge, clear of copper, and a USB-C port charges the battery.',
    outcome: 'A compact routed board with a full 3D model.',
    specs: [['Size', '84.5 × 55.5 mm'], ['Sensors', 'Sound and light'], ['Storage', 'SD card and flash'], ['Charging', 'USB-C'], ['Radio', 'Module with board antenna']], tools: ['KiCad', 'RF layout', 'Battery charging', '3D model'],
    images: [['Top 3D view with dimensions: microphone, SD slot and wireless module']] },
  { slug: 'interleaved-pfc', cat: 'matlab', lead: 'fazal', title: 'Cleaner mains current for HVAC', short: 'Two interleaved boost stages hold a steady 400 V and smooth the input current.',
    why: 'Air-conditioning drives pull current in sharp pulses, which hurts power quality.',
    what: 'A rectifier feeds two boost stages that switch in turn, so their ripple partly cancels. An outer loop holds the voltage, and an inner loop shapes the current to follow the mains.',
    outcome: 'The simulated output stays at a stable 400 V with low ripple and a smoother input current.',
    specs: [['Output', '400 V DC'], ['Stages', '2, interleaved'], ['Control', 'Closed-loop PI'], ['Use', 'HVAC supplies']], tools: ['MATLAB', 'Simulink', 'PFC', 'PI control'],
    images: [['Simulink model with rectifier, interleaved boost and feedback control'], ['Mains input, rectified voltage and a flat 400 V output']] },
  { slug: 'esp32-c3-target', cat: 'firmware', lead: 'fazal', title: 'ESP32-C3 test target', short: 'A small board built to be probed, measured and reset a thousand times.',
    why: 'Testing signals on a finished product is awkward. A target board brings the interesting points out where a probe can reach them.',
    what: 'Our team designed a 2-layer board with the bare ESP32-C3 chip, its own 3.3 V supply, boot and reset keys, pin headers and a coaxial interface for signal probing.',
    outcome: 'The design was prepared for fabrication and assembly.',
    specs: [['Chip', 'ESP32-C3'], ['Layers', '2'], ['Supply', '3.3 V regulator'], ['Probing', 'SMA interface'], ['Controls', 'Boot and reset']], tools: ['EasyEDA', 'ESP32-C3', 'Signal probing', 'PCB layout'],
    images: [['Top copper of the square ESP32-C3 board'], ['Bottom view of the same board']] },
  { slug: 'three-level-inverter', cat: 'matlab', lead: 'fazal', title: 'Three-level grid inverter', short: 'Cleaner three-phase current, locked to the grid.',
    why: 'An extra voltage level brings the inverter output closer to a sine wave before any filtering.',
    what: 'The Simulink model covers the three-level bridge, grid synchronisation and a current controller that chooses the switching states.',
    outcome: 'The simulated inverter holds balanced three-phase currents in step with the grid.',
    specs: [['Topology', 'Three-level'], ['Connection', 'Three-phase grid'], ['Control', 'Current control in dq'], ['Checked', 'Voltage and current waveforms']], tools: ['MATLAB', 'Simulink', 'Inverter control', 'Grid sync'],
    images: [['Simulink model of the inverter, grid and controller'], ['Balanced three-phase currents in black, red and blue']] },
  { slug: 'swer-feeder', cat: 'matlab', lead: 'fazal', title: 'One wire, 80 km, earth return', short: 'A fault at kilometre 48, and the voltage it leaves in the ground.',
    why: 'Single-wire lines bring power to remote places cheaply by using the earth as the return path. During a fault, that makes the ground itself a hazard.',
    what: 'We modelled the full feeder with its transformers, loads, line capacitance and earth electrodes, then applied a fault at 48 km and measured the current at each electrode.',
    outcome: 'A model that shows how earth-return current and step voltage behave along the line during a fault.',
    specs: [['Length', '80 km'], ['Frequency', '50 Hz'], ['Fault', 'At 48 km'], ['Measured', 'Electrode current, step voltage']], tools: ['MATLAB', 'Simulink', 'Fault analysis', 'Grounding'],
    images: [['Wide Simulink diagram of the feeder, transformers and earth electrodes']] },
  { slug: 'arc-furnace', cat: 'matlab', lead: 'fazal', title: 'Inside an electric arc furnace', short: 'Thousands of amps through an arc that never behaves the same way twice.',
    why: 'An arc is one of the least linear loads on a power system, and its swings disturb everything connected nearby.',
    what: 'The simulation follows current, voltage and power in each phase and plots the voltage-current loop that gives an arc its character.',
    outcome: 'A clear picture of the start-up transient, the distorted arc voltage and the power variation that follows.',
    specs: [['Phases', '3'], ['Peak phase current', 'Above 2,000 A'], ['Plotted', 'Current, voltage, V-I loop, power']], tools: ['Simulation', 'Waveform analysis', 'Power quality'],
    images: [['Four plots: phase currents, arc voltages, voltage-current loop and arc power']] },
];

// Service pages: one page per service, written for the searches clients make.
// title = browser tab and Google headline (keep under ~60 characters). desc = Google snippet (~150 characters).
export const servicePages = [
  {
    slug: 'pcb-design', key: 'pcb',
    title: 'PCB Design Services: Schematic to Gerber | NodeCraft Studio',
    desc: 'Freelance PCB design in KiCad, Altium and EasyEDA: schematic, 2 to multilayer layout, 3D model, Gerbers, BOM and pick-and-place ready for JLCPCB.',
    h1: 'PCB design services, from schematic to fab files',
    lede: 'We design circuit boards for startups, researchers and students: schematic, layout, 3D model and the files a factory needs to build them.',
    intro: [
      'Most boards we design start as a sketch, a breadboard or a list of parts. We turn that into a schematic you can read, a layout that passes design-rule checks, and a 3D model you can fit into your enclosure before anything is ordered.',
      'We work in KiCad, Altium Designer and EasyEDA, and we prepare outputs for manufacturers such as JLCPCB and PCBWay, including assembly files when you want the parts soldered for you.',
    ],
    builds: [
      ['Microcontroller boards', 'ESP32, ESP32-S3, ESP32-C3, STM32 and Arduino-based boards with USB-C, programming headers and clean power.'],
      ['Wireless and IoT boards', 'Wi-Fi, Bluetooth, 4G LTE and 2.4 GHz radios, with the antenna area kept clear of copper.'],
      ['Motor and power boards', 'Motor drivers, relay boards, buck converters and battery charging, with track widths sized for the current.'],
      ['Compact and multilayer boards', '4-layer and denser boards, fine-pitch parts, and boards that have to fit an existing enclosure.'],
      ['Design review and repair', 'A second pair of eyes on your schematic or layout, with problems ranked by how much they matter.'],
    ],
    get: ['Schematic as PDF and source files', 'Routed layout that passes DRC', '3D model (STEP) of the finished board', 'Gerber and drill files', 'Bill of materials and pick-and-place file', 'Notes for ordering from your manufacturer'],
    faq: [
      ['Which software do you use for PCB design?', 'KiCad, Altium Designer or EasyEDA. We usually work in the tool you already use, so you can edit the design later.'],
      ['How many layers can you design?', 'Most of our boards are 2 or 4 layers. We plan the stack-up with you when a design needs more.'],
      ['Can you get the board made and assembled?', 'We prepare files ready for manufacturers such as JLCPCB and PCBWay and guide you through the order. You pay the manufacturer directly.'],
      ['How do I get a price for my PCB?', 'Send a description of what the board must do, a rough parts list or sketch, and your deadline on WhatsApp or by email. We reply with questions, then a written price and date.'],
    ],
  },
  {
    slug: 'matlab-simulink', key: 'matlab',
    title: 'MATLAB & Simulink Simulation Services | NodeCraft Studio',
    desc: 'MATLAB/Simulink models for solar PV, battery storage, inverters, converters, motor drives and power systems, with plots and explanations for research and FYPs.',
    h1: 'MATLAB and Simulink simulation services',
    lede: 'We build Simulink models of power electronics, renewable energy, motor drives and control systems, and we explain every result so you can defend it.',
    intro: [
      'A good model answers a question: will this converter hold its voltage, how big should this battery be, does this controller stay stable? We start from that question, build the model in MATLAB, Simulink and Simscape, and show the answer in clear plots.',
      'We work with engineers, researchers and students. For university work we build the model with you and explain it, so you understand what you present.',
    ],
    builds: [
      ['Solar PV and MPPT', 'PV arrays, MPPT algorithms such as P&O and incremental conductance, and grid-connected or standalone systems.'],
      ['Battery storage and microgrids', 'BESS sizing and control, energy management, hybrid PV, wind and diesel microgrids, and EV charging.'],
      ['Power electronics', 'Boost, buck and high-gain DC-DC converters, PFC rectifiers, and two- and three-level inverters.'],
      ['Motor drives and machines', 'Field-oriented control, DFIG and induction machines, BLDC and PMSM drives.'],
      ['Power systems and control', 'IEEE bus systems, grid-forming inverters, fault and stability studies, PID, fuzzy and model predictive control.'],
    ],
    get: ['Working Simulink model and MATLAB scripts', 'Plots of every result you need', 'Notes on how the model works', 'Parameter values with their sources', 'Fixes for solver and convergence errors', 'Help with the report section, if you ask'],
    faq: [
      ['Which MATLAB version do you use?', 'Recent MATLAB and Simulink releases. Tell us your version before we start and we save the model so it opens on your computer.'],
      ['Can you fix my existing Simulink model?', 'Yes. Send the model and describe what goes wrong. Solver errors, unstable control loops and unrealistic results are common problems we fix.'],
      ['Do you help with final-year projects and theses?', 'Yes. We build and explain the model with you. Please follow your university\'s rules on outside help.'],
      ['Can you reproduce the results of a research paper?', 'Often, yes. Send the paper, and we tell you which results can be reproduced from the information it gives.'],
    ],
  },
  {
    slug: 'embedded-firmware', key: 'firmware',
    title: 'Embedded Firmware & IoT Development: ESP32, STM32 | NodeCraft Studio',
    desc: 'Embedded firmware for ESP32, STM32 and Arduino: sensors, motors, Wi-Fi, BLE and LTE, plus board bring-up, debugging and IoT dashboards.',
    h1: 'Embedded firmware and IoT development',
    lede: 'We write the code that runs on your board, connect it to sensors, motors and radios, and get the data to a phone or dashboard.',
    intro: [
      'Firmware is where a board comes alive, and where most prototypes get stuck. We bring up new boards, write drivers for sensors and actuators, and connect devices over Wi-Fi, Bluetooth Low Energy, LTE or 2.4 GHz radio.',
      'Because we also design PCBs, we can read your schematic and find the problems that sit between hardware and software.',
    ],
    builds: [
      ['ESP32 firmware', 'ESP32, ESP32-S3 and ESP32-C3 projects with Wi-Fi, BLE, web dashboards and over-the-air updates.'],
      ['STM32 firmware', 'STM32 projects with timers, PWM, ADC, UART, I2C, SPI and CAN, bare-metal or with FreeRTOS.'],
      ['Motor and relay control', 'Stepper, servo and DC motor control, and safe switching of relays and loads.'],
      ['Connected devices', 'Sensor nodes, remote monitoring and control systems that report to an app or dashboard.'],
      ['Bring-up and debugging', 'First power-on of a new board, fixing boards that do not boot, and tracking down intermittent faults.'],
    ],
    get: ['Source code with comments', 'Build and flashing instructions', 'Wiring or pin map', 'Test notes showing what was checked', 'Help with the first build on your side'],
    faq: [
      ['Which microcontrollers do you work with?', 'Mostly ESP32 and STM32, and Arduino boards. Ask about others.'],
      ['Can you write firmware for a board you did not design?', 'Yes. Send the schematic and tell us what the board should do.'],
      ['Do I need to send you hardware?', 'Not always. Much of the work can be done remotely with your schematic and a board on your side. We tell you early if we need one here.'],
      ['Can you also build the app or dashboard?', 'For simple dashboards and web interfaces, yes. We tell you up front if your app needs a specialist.'],
    ],
  },
  {
    slug: 'ai-ansys-cad', key: 'ai',
    title: 'AI, Ansys Maxwell & Engineering CAD Services | NodeCraft Studio',
    desc: 'Deep learning for vision and energy data, Ansys Maxwell motor simulation, and engineering CAD, by electrical engineers who also design the hardware.',
    h1: 'AI, Ansys and engineering CAD',
    lede: 'Trained models for images and energy data, electromagnetic simulation in Ansys Maxwell, and the drawings that hold a product together.',
    intro: [
      'Some projects need more than a board or a Simulink model. We train deep learning models in Python for image and sensor data, run Ansys Maxwell simulations of motors and magnetic parts, and prepare CAD drawings.',
      'Because we are electrical engineers first, we connect these results back to the hardware: what the model needs from the sensor, or what the simulation means for the motor design.',
    ],
    builds: [
      ['Computer vision', 'Image segmentation and detection with networks such as U-Net and YOLO, including satellite images.'],
      ['Energy and sensor data', 'Models and tools that turn measured or public data into answers, such as wind speed at any height.'],
      ['Ansys Maxwell', 'Motor and magnetic simulations, including checking and fixing torque results.'],
      ['Engineering CAD', 'Mechanical drawings and 3D models for enclosures and assemblies.'],
    ],
    get: ['Trained model or simulation files', 'Code and the steps to run it', 'Results with plots', 'A short report of what was found'],
    faq: [
      ['Which AI tools do you use?', 'Python with common deep learning libraries, and Google Earth Engine for satellite data.'],
      ['Can you simulate my motor in Ansys Maxwell?', 'Yes. Send the geometry or the existing project and what you want to learn from it.'],
      ['Can you put a trained model on a microcontroller?', 'For small models, often yes. We check the memory and speed limits with you first.'],
    ],
  },
];
