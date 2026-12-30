/* All site content lives here. Photos are served from the company's existing Wix media library;
   to self-host them, put files in /public and change `img` below. */
export const img = (id, w, h) => `https://static.wixstatic.com/media/${id}/v1/fill/w_${w},h_${h},al_c,q_80,enc_auto/photo.jpg`
/* The same photo at smaller widths, so the browser fetches only what the screen needs. */
export const photoSet = (id, w, h) => [0.45, 0.7, 1].map((k) => `${img(id, Math.round(w * k), Math.round(h * k))} ${Math.round(w * k)}w`).join(', ')
export const fit = (id, w, h) => `https://static.wixstatic.com/media/${id}/v1/fit/w_${w},h_${h},q_90,enc_auto/logo.png`

export const LOGO = '691f33_02b366e4bc514e58895cf3acd6c0fa52~mv2.png'
// Cropped to the artwork: the source file has wide empty margins.
export const LOGO_SRC = `https://static.wixstatic.com/media/${LOGO}/v1/crop/x_220,y_710,w_3950,h_710/fill/w_460,h_83,q_90,enc_auto/logo.png`
export const LEED = 'ba243e_d219cb4592f3406181f142cba7299622~mv2.jpg'
export const PROFILE_PDF = 'https://www.pncomposite.net/_files/ugd/691f33_66f2b1e4012a40188150c3d54030bf83.pdf'
export const VIDEO = 'Ag5s9yOeOrU'

/* High-resolution photographs (4,000 px and up), the only ones used full-screen. */
export const shots = {
  loom: 'nsplsh_677251685f785f765a4b4d~mv2_d_4896_3264_s_4_2.jpg', floor: 'ba243e_d50af73e1ed24a9bb5b370b56bccb2ee~mv2.png',
  sewing: '11062b_70875427bd124d56a524012a49fa1166~mv2.jpg', rolls: '14dc436b7faf4c38980af6ef006b6af5.jpg',
  shirts: 'nsplsh_78504a594c306c35496938~mv2_d_7952_5304_s_4_2.jpg', yarn: 'ba243e_07aea25ad69a4460bf9ad6c59832adb8~mv2.jpg',
  spools: 'ba243e_55e4490694b1418ba852dcc356e431f8~mv2.jpg', forest: '11062b_d578b9d4ffba48c68d086ec29fe9e6f0f000.jpg',
  spiral: '11062b_952485dce28e4eac9e9f09d63fdc9ada~mv2.jpg', solar: '11062b_bf6ce0b450f34d21b445376e4e22db25~mv2.jpg',
}

/* Landscape crops that keep faces clear of the headline (pixels in the original file). */
const crops = { [shots.sewing]: 'x_0,y_1120,w_3750,h_2344' }
export const wide = (id, w, h) => (crops[id] ? `https://static.wixstatic.com/media/${id}/v1/crop/${crops[id]}/fill/w_${w},h_${h},al_c,q_80,enc_auto/photo.jpg` : img(id, w, h))

export const nav = [
  ['/', 'Home'], ['/about', 'About'], ['/team', 'Team'], ['/projects', 'Projects'],
  ['/environment', 'Environment'], ['/vision', 'Vision'], ['/career', 'Career'],
]

export const company = {
  hq: 'Flat 9, House 03, Road 20, Gulshan-1, Dhaka-1212, Bangladesh',
  factory: '529, Ambag, Nilnagar, Ward No. 10, Zone-07, Konabari, Gazipur, Post Code-1346, Bangladesh',
  phone: '+88(02) 883 5224', tel: '+88028835224', fax: '+88(02) 883 5225',
  email: 'info@pncomposite.com', hr: 'hr6@pncomposite.com',
}

export const social = [
  ['Facebook', 'https://www.facebook.com/pncompositeltd'], ['Instagram', 'https://www.instagram.com/p.n.composite_ltd'],
  ['LinkedIn', 'https://linkedin.com/company/pncomposite'], ['X', 'https://x.com/pncomposite'],
  ['YouTube', 'https://www.youtube.com/@pncompositeltd'], ['Pinterest', 'https://www.pinterest.com/pncompositeltd/'],
  ['Bluesky', 'https://bsky.app/profile/pncomposite.bsky.social'],
]

export const steps = [
  ['Knitting', 'Yarn becomes jersey on imported circular machines, in multiple widths, with every roll checked.', '40 tons of knit fabric a day'],
  ['Dyeing', 'High-temperature and soft-flow machines colour the cloth with AZO-free dyes, double-checked for colourfastness.', '40 tons dyed a day'],
  ['Printing', 'Screen, sublimation, digital and all-over print, using PVC, phthalate and AZO-free inks.', 'Placement and all-over prints'],
  ['Embroidery', 'Computerised machines stitch each buyer’s design straight onto the knit.', '1 million stitches a day on 39 heads'],
  ['Washing', 'Enzyme, pigment, acid, burn-out and cool-dye washes, all done in-house.', '10,000 to 15,000 pieces a day'],
  ['Cutting', 'CAD, auto spreaders and auto cutters get the most garment out of every metre.', '90,000 cut panels a day'],
  ['Sewing', 'Basics, casuals, polos, jackets and fashion pieces, tracked through production by software.', '120,000 garments a day'],
  ['Finishing', 'Each garment is ironed, checked, folded, tagged and packed to the customer’s specification.', '100,000 garments ironed a day'],
]

export const ventures = [
  { id: 'garments', name: 'Garments', photo: 'nsplsh_78504a594c306c35496938~mv2_d_7952_5304_s_4_2.jpg', photo2: 'nsplsh_78504a594c306c35496938~mv2_d_7952_5304_s_4_2.jpg',
    short: 'Cutting, sewing, embroidery, ironing and packing under one roof.',
    body: 'Automated fabric lay, CAM cutting and production tracking software keep waste low and turnaround quick. Finished clothes are folded, tagged, sized and packed to each customer’s specification.',
    facts: [['Sewing', '120,000 garments a day'], ['Cutting', '90,000 panels a day'], ['Ironing', '100,000 garments a day'], ['Embroidery', '39 heads, 1 million stitches a day']] },
  { id: 'textile', name: 'Textile', photo: 'ba243e_07aea25ad69a4460bf9ad6c59832adb8~mv2.jpg', photo2: 'ba243e_d50af73e1ed24a9bb5b370b56bccb2ee~mv2.png',
    short: 'Knitting, dyeing, finishing and printing: 40 tons of fabric a day.',
    body: 'Knitting, dyeing, finishing and embellishment run as one line. Our dyeing lab matches each buyer’s colour and tests fabric for shrinkage and wear, and our design house turns ideas into artwork ready for print.',
    facts: [['Knitting', '40 tons a day'], ['Dyeing', '40 tons a day, AZO-free'], ['Stenter', '30 tons a day, 8 chambers, made in Germany'], ['Washing', '10,000 to 15,000 pieces a day']] },
  { id: 'spinning', name: 'Spinning', photo: '11062b_78134d5be79b47c69ab7a9d034104c44~mv2_d_3949_2633_s_4_2.jpg',
    short: 'Melange and fashion yarn.',
    body: 'Spinning twists cleaned and combed fibre into yarn. Our focus is melange and fashion yarn, spun on ring frames with auto doffing.',
    facts: [['Speciality', 'Melange and fashion yarn'], ['Process', 'Ring frames with auto doffing']] },
  { id: 'accessories', name: 'Accessories', photo: 'ba243e_55e4490694b1418ba852dcc356e431f8~mv2.jpg', photo2: '11062b_d94583815ffe476a935bd4028ab4b52c~mv2.jpg',
    short: 'Sewing thread, adhesive tape and elastic.',
    body: 'The small parts decide how a garment looks, fits and lasts. We supply the thread, tape and elastic that hold ours together.',
    facts: [['Products', 'Sewing thread, adhesive tape, elastic']] },
  { id: 'logistics', name: 'Logistics', photo: 'ba243e_49bd2aa91b094b1083e4fcf757ee23e4~mv2.jpg', photo2: '11062b_b0210b1228624c0f8919acc7c3c3ae8b~mv2.jpg',
    short: 'More than 100 trucks, with sea and air shipping.',
    body: 'From raw material in to finished goods out, we plan the transport ourselves so that orders reach customers on time.',
    facts: [['Fleet', '100+ trucks'], ['Shipping', 'Sea and air'], ['Paperwork', 'In-house commercial facilities']] },
  { id: 'retail', name: 'Retail', photo: 'ba243e_dbeb6c7bb2f347fbbdcfc9cf83bcdd72~mv2.jpg', photo2: '11062b_989ee4193daa444dba6e4ed73159279b~mv2.jpg',
    short: 'Apparel, accessories and fabrics for the shop floor.',
    body: 'Retail brings the group closer to the people who wear what we make, across apparel, home furnishings, accessories and fabrics.',
    facts: [] },
]

export const brands = [
  ['Lefties', '691f33_f0a6af9ebc7a4cf0b6ad2ba40e93405b~mv2.jpg'], ['Pull & Bear', '691f33_dbaf8ce34e454f289a54d033addf5d4c~mv2.jpg'],
  ['Next', '691f33_65947e2c0c524583a98eb63250c1f27d~mv2.jpg'], ['Teddy Group', '691f33_5cf439b8999c4be2aefa0eb7544aa30a~mv2.jpg'],
  ['George', '691f33_482205c75e244788ac04aeab3ad4901a~mv2.jpg'], ['Primark', '691f33_5e9c82ae7820479991a79ce0b0d6ef24~mv2.jpg'],
  ['Fila', '691f33_e0dc1b82077c4e8e9c68e27e94e6e725~mv2.jpg'], ["O'stin", '691f33_32c9ad66cf104055a1e9965a1960a01a~mv2.jpg'],
  ['Bonobo', '691f33_6ecc8864c48e417986d22cdd28996a6e~mv2.jpg'], ['Tesco', '691f33_b5cb7777c872496783055154f3344fbf~mv2.jpg'],
  ['U.S. Polo Assn.', '691f33_1d94329a5a9f4ab68c114c44d7102133~mv2.jpg'], ['Conbipel', '691f33_c82b6d155f5644df82a78ed1bb1536bb~mv2.jpg'],
  ['Dub', '691f33_3a603870d85c4be8baa09227ae871baa~mv2.jpg'], ['Reverse', '691f33_9913ae5e57604a28b633100927102ae9~mv2.jpg'],
  ['LPP', '691f33_61c6dd7814c54aa6a98e6767328c3887~mv2.jpg'], ['YXXYXX', '691f33_ee50066c15e4491697ed8f11a1138851~mv2.jpg'],
  ['Richmond', '691f33_78d788d1b1734f1a8ac6624946b637be~mv2.jpg'],
]

export const certifications = [
  { title: 'Fibre and content', text: 'Where the fibre comes from, and how much of it is organic or recycled.', items: [
    ["Global Organic Textile Standard", 'ba243e_035e93ece6a64c078ce3046ec347eed9~mv2.jpg'],
    ["Global Recycled Standard", 'ba243e_6eb146e9b32b497ea9ec6fc4a0d7cc28~mv2.jpg'],
    ["Recycled Claim Standard", 'ba243e_4664635618844d60b6b247e4cd59cfe5~mv2.jpg'],
    ["Organic Content Standard", 'ba243e_06c1b5a2159a4791842a0eb96c7be44a~mv2.jpg'],
    ["Better Cotton Initiative", 'ba243e_7d0af1546990475ca406c4b96ced2c72~mv2.jpg'],
  ] },
  { title: 'Water, energy and chemicals', text: 'How we measure and reduce what production uses and releases.', items: [
    ["Partnership for Cleaner Textile", 'ba243e_1b2a70aea9054a259d084454693b8237~mv2.jpg'],
    ["PURE resource efficiency project", 'ba243e_a3709b362e274b6daf2f8215fff8168d~mv2.jpg'],
    ["CPI2", 'ba243e_d4658c1396064214b708f824db008d2e~mv2.jpg'],
    ["Higg Index", 'ba243e_409dabb88d6d43f4a3954bfb7acb043a~mv2.jpg'],
    ["Oeko-Tex Standard 100", 'ba243e_eedbf108ebcd4b68b74d10ce01ad792a~mv2.jpg'],
    ["Green World Technologies", 'ba243e_303712a9f64d448abe53db8ce58719fe~mv2.jpg'],
  ] },
  { title: 'People and safety', text: 'Working conditions, fair treatment and safe buildings.', items: [
    ["Sedex", 'ba243e_8a036d4c331140f79f3f21f1e0d98581~mv2.jpg'],
    ["BSCI", 'ba243e_7462d7b7abf9498d92a1edc1f15d677d~mv2.jpg'],
    ["WRAP", 'ba243e_80bd35f32d2c4507af1f23457f868fe5~mv2.jpg'],
    ["Social and Labor Convergence", 'ba243e_6dcfd4e93e7049eca6f4533c58c81499~mv2.jpg'],
    ["Accord", 'ba243e_80ab8d62519f4980b7448463a27ae04d~mv2.jpg'],
    ["Alliance", 'ba243e_e12908e4eb6b4a98b5ed4311fc344d0a~mv2.jpg'],
  ] },
  { title: 'Quality management', text: 'An independently certified management system.', items: [
    ["ISO 9001, Intertek", 'ba243e_f622ad60f0024cac8cf27ea8034927a5~mv2.jpg'],
  ] },
]

export const members = [
    ["Bangladesh-German Chamber of Commerce and Industry", 'ba243e_c37313b6faab4dbaa69da8239d7fa19d~mv2.png'],
    ["Bangladesh Textile Mills Association", 'ba243e_aa5b4e4bd2a944b1ad6674ba3024c526~mv2.png'],
    ["Dhaka Chamber of Commerce and Industry", 'ba243e_f3c30cd32c874d968ab7f5f9f0e5f628~mv2.png'],
    ["Spain Bangladesh Chamber of Commerce and Industry", 'ba243e_d609684caf674917b79ed32d7c85c986~mv2.png'],
    ["Bangladesh Garment Manufacturers and Exporters Association", 'ba243e_c1e073a7f5ac4c489aeb754793e3b627~mv2.png'],
    ["Bangladesh Knitwear Manufacturers and Exporters Association", 'ba243e_427aa60951f84e57b89f93298bb83b58~mv2.png'],
]

export const goals = [
  ['Innovation', 'Continuously innovate and expand our product portfolio to respond to evolving customer needs and global market trends.'],
  ['Quality', 'Uphold uncompromising standards of quality and craftsmanship across every stage of manufacturing.'],
  ['People', 'Build an inclusive and empowering workplace that values diversity, skill development and teamwork.'],
  ['Sustainability', 'Integrate sustainable practices throughout our supply chain to reduce environmental impact and support responsible manufacturing.'],
  ['Partnership', 'Develop strong, long-term partnerships with suppliers, customers and stakeholders through integrity, transparency and mutual trust.'],
  ['Efficiency', 'Strive for operational excellence and efficiency to maximise profitability and ensure long-term financial stability.'],
]

export const capabilities = [
  ['Machine facilities', 'World-class textile equipment and a garment section built around modern technology.', 'ba243e_efe5140955e44eda931ccc6e90b9137b~mv2.jpg', '/projects#textile'],
  ['Product facilities', 'The best of technology and the best of our people, working together on every order.', 'ba243e_f375b668354943e18d0f6fe7cdd413b4~mv2.jpg', '/projects#garments'],
  ['Compliance and CSR', 'We contribute to the development of our workers and serve people in need.', 'ba243e_fb2ee3a25cdb4669a5d3b6153604d4ee~mv2.jpg', '/team'],
  ['Sustainable ambient', 'Efficient, up-to-date technology that keeps the environment green.', 'ba243e_69043dfc8c744ea1b20ade31744c4815~mv2.jpg', '/environment'],
]

export const csr = [
  ['Annual iftar party', 'ba243e_47a4183d0a534c798e9d297a8dcfdfd5~mv2.jpg'], ['Religion and empathy', 'ba243e_c97ca776f9f64850bcb25f59f01f11cf~mv2.jpg'],
  ['Prayer facilities', 'ba243e_155b9a4449354b3d8117b4a0c94edc75~mv2.jpg'], ['Group insurance schemes', 'ba243e_aa528aa5b925462aa31c679013e41dfc~mv2.jpg'],
  ['Greetings to new mothers and babies', 'ba243e_c2a37cf9a9f54f1aa0489c816605bf2a~mv2.jpg'], ['Nutrition program', 'ba243e_f1d6ba3e2ff84a448060976330c3955a~mv2.jpg'],
  ['Fire drill awareness training', 'ba243e_173b72293030499188541487a0ad91ba~mv2.jpg'], ['Fitness club', 'ba243e_0aab9e99a35649148d3dd12fbbf824b1~mv2.jpg'],
]

export const training = ['ba243e_ac00d71a4f1f4b5783937a5dc57542a3~mv2.jpg', 'ba243e_8bc49ddb2c44427589f4f5c55514c93a~mv2.jpg', 'ba243e_ca852dfe6e22494b9f507ee1845a154d~mv2.jpg', 'ba243e_77fd7c2694314bfb9eaf1ffa428b2d45~mv2.jpg']

export const benefits = [
  ['Pay', [
    ['Annual wage increment', 'After the first full year, wages can be raised by up to 10 percent.'],
    ['Festival bonus', 'Two bonuses a year for festivals such as Puja, Eid-ul-Fitr, Eid-ul-Adha and Christmas.'],
    ['Incentive pay', 'Extra pay for accomplishing a specific goal or for outstanding performance.'],
    ['Leave encashment', 'Workers are paid each year for the leave they have not taken.'],
    ['Bank account and debit card', 'A free Dutch-Bangla Bank salary account. We cover the yearly debit card fee.'],
  ]],
  ['Time off', [
    ['Paid leave', '10 days of casual leave, up to 18 extra days off, and 14 days of paid sick leave every year.'],
    ['Maternity benefit', '16 weeks of paid maternity leave.'],
  ]],
  ['Health and safety', [
    ['Primary health care', 'Two full-time doctors on site, with free check-ups, first aid and medication.'],
    ['Group insurance', 'Compulsory group cover that pays 2 lac for every normal death of a worker at the factory. We were the first in Bangladesh to introduce it.'],
    ['Compensation for injuries', 'An on-site health care facility for workplace injuries, with payment available beyond counselling.'],
    ['Fitness club', 'A gym with contemporary equipment, open to the whole PN team.'],
  ]],
  ['Daily life', [
    ['Meal facilities', 'A balanced diet for entry and mid-level management employees.'],
    ['Prayer facilities', 'Separate prayer rooms for men and women, plus a temple and rooms for other beliefs.'],
    ['Awareness and training', 'Fire drills, basic fire safety, skill development and counselling.'],
  ]],
]

export const partners = [
  ['Impactt', 'ba243e_fb9d9afb6fa14f989ba1243e8fa818ae~mv2.jpg'], ['Accord', 'ba243e_6dc5f078d32a4639b948376fd625b80a~mv2.jpg'],
  ['Alliance', 'ba243e_9c2b37788b804d649d014c9d5edf1dc9~mv2.jpg'], ['Jibika', 'ba243e_62f6517bc35b447288954427de57f40b~mv2.png'],
  ['IPA', 'ba243e_04422aaf277b48e194ff17f7f93b2f6b~mv2.jpg'], ['Dutch-Bangla Bank', 'ba243e_98a29523cd0d47cab91bf554c382ad95~mv2.jpg'],
  ['Sudokkho', 'ba243e_4d9fde62840b4685a944640943ae7387~mv2.jpg'], ['GIZ', 'ba243e_7ef42c5b83494f90a13f70e294c40d95~mv2.jpg'],
]

export const upcoming = [
  'Worker accommodation, hospitals and academic institutions', 'More daycare centres at community level',
  'A standard of education for female employees', 'Mandatory gender-sensitive training for all workers',
  'A stronger formal complaint mechanism in the plant', 'Awareness programs on workers’ rights for employees and mid-level management',
  'A long-term skill development plan that keeps pace with automation',
]

export const fire = [
  ['On every floor', 'Active fire protection devices on each floor put out or contain small fires, backed by a wide range of world-class extinguishers.', 'ba243e_8279015a0d874ea2854af2ea8dfe5f23~mv2.jpg'],
  ['1,200 gallons a minute', 'Water hydrants, hose reels and hydrant pumps draw on their own water supply to stop a fire spreading.', 'ba243e_da9b3ef8633646ed85aa69df17c278e3~mv2.jpg'],
  ['A drill every 15 days', 'We run and record a complete fire drill, with regular checks on alarms, exits and emergency lights.', 'ba243e_c5d3160e3c1f4075ae6cffd6c4dfc73b~mv2.jpg'],
]

export const energy = [
  ['Condensate recovery', 'Condensate traps and recovery pumps collect condensate and return it to the boiler feed tank, so less energy is needed to heat the rest of the tank. They also purge water from our compressed air systems.', 'ba243e_2ef16ca6c9894ec8a36f07bc2b7d4f6a~mv2.jpg'],
  ['Booster pumps and air compressors', 'Booster pumps keep water pressure steady on the upper floors of our buildings. Compressors store energy as pressurised air to use when machines need it.', 'ba243e_58dc64f901444c91bff77b094e409064~mv2.jpg'],
  ['Economizer boiler', 'A built-in economizer recovers heat from exhaust gas and passes it to the boiler feed water, which stays above 90°C in an insulated tank. That raises thermal efficiency and cuts CO₂ emissions.', 'ba243e_dd9b58677002463582b98042e7147246~mv2.jpg'],
]

export const initiatives = [
  ['Water', [
    ['Rainwater harvesting', 'A 350,000 sq. ft rooftop system collects and filters storm water for dyeing, washing and other uses, saving about 35 million litres of groundwater every year.'],
    ['Water use reduction', 'Efficient fixtures are planned to cut water use by 45%. Water from the wash basins will be reused for gardening, saving about 250 litres a day.'],
    ['Water efficiency', ['Water use reduction', 'Water reuse for landscaping and flushing']],
  ]],
  ['Energy and air', [
    ['Energy and atmosphere', ['On-site renewable energy', 'Enhanced refrigerant management', 'Purchase of green power']],
    ['On-site renewable energy', 'We plan to install solar photovoltaic panels with a capacity of 10 kW.'],
    ['Fresh air supply', 'Fans ventilate spaces without air conditioning. In occupied, air-conditioned spaces an energy recovery ventilator is intended to supply at least 40% more fresh air than the ASHRAE 62.1 standard.'],
    ['Indoor environment quality', ['Increased ventilation', 'Low-emitting adhesives, paints, flooring and boards', 'Lighting and thermal control', 'Daylight and views']],
  ]],
  ['Land and planting', [
    ['Roof garden', 'Potted native plants cover 60% of the factory roof, reducing the heat island effect and cooling the building.'],
    ['Native landscaping', 'A landscaped area equal to the building footprint, planted with jackfruit, mango, sapota, ficus, neem, moringa, jasmine, kamini and hibiscus, with Bermuda and lemon grass turf.'],
    ['Sustainable sites', ['Erosion and sedimentation control', 'Alternative fuel vehicles', 'Vegetated open space', 'Storm water quantity and quality control', 'Cooler building and parking roofs', 'Light pollution reduction', 'Bicycle storage and changing rooms']],
  ]],
  ['Materials and people', [
    ['Materials and resources', ['Reuse of existing walls, floors, roof and 50% of interior non-structural elements', 'Construction waste management', 'Recycled content', 'Regional materials', 'Certified wood']],
    ['Innovation and design', ['Waste to fabric', 'Sludge to fertiliser', 'Plastic waste to polyester', 'Drip irrigation for landscaping', 'Task lighting for offices and production machines', 'Green education program', 'Solar panels']],
    ['Community connectivity', 'We site projects near homes and basic amenities: banks, places of worship, groceries, schools, libraries, restaurants, fitness centres and senior care.'],
    ['Green posters', 'Posters around the building teach everyone how to use electricity and water well and to manage waste.'],
  ]],
]

export const projects = [
  { name: 'PRS Textile', place: 'Narayanganj, 30 km from Dhaka city centre', text: 'A manufacturing unit, built and complete.', area: '50,000 sq. ft', invest: 'USD 30 million', status: 'Completed', photo: 'ba243e_db2ca0cc2dbe48a298e26e7d6b24a368~mv2.jpg' },
  { name: 'Beam dyeing and central warehouse at PNCL', place: 'Konabari, Gazipur, 30 km from Dhaka city centre', text: 'An expansion that raises our current capacity while following the principles of LEED and the U.S. Green Building Council.', area: 'To be decided', invest: 'USD 50 million', status: 'In planning, completion 2022', photo: 'ba243e_325e20a3edbd426e96c8acebb3dd8bfc~mv2.jpg' },
  { name: 'PNKL', place: 'Konabari, Gazipur', text: 'A 100% export-oriented ready-made garment factory with modern embellishment facilities.', area: '250,000 sq. ft', invest: 'USD 50 million', status: 'In planning, completion 2025', photo: 'ba243e_ccbc6091cfdd4283bcd759e26e192a13~mv2.jpg' },
  { name: 'Premier Costpin Ltd. (PCSL)', place: 'Chandora, Kaliakoir', text: 'Our largest planned site.', area: '1 million sq. ft', invest: 'USD 80 million', status: 'In planning, completion 2030', photo: 'ba243e_380a986821f34a14ba2e530346fbab1d~mv2.jpg' },
]
