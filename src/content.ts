export const content = {
  email: 'matthew@schoolfarmnetwork.com',
  whatsapp: '+254 180 702 198',
  linkedin: '',   // company page URL, shown in the footer once added
  enquirySubject: 'School Farm Network enquiry',
  headline: 'School land that pays for school lunch',
  intro: "Many public schools in Kenya have land that is unused, or that parents farm for maize and beans to eat at home. Meanwhile many children miss school lunch because their parents can't afford it. We train parents to grow herbs for export on that land, supply their inputs on credit and buy everything they grow. Their sales pay for their children's lunches.",
  reveal: "Every school with land should be able to pay for its pupils' lunch. We're building the network that makes it possible. The training, the buyers and the systems, with parents doing the farming. Our hub farm in Kajiado plants in January 2027, and parents' farms open in Kajiado and Murang'a as buyers commit.",
  proof: [
    {value:32,unit:' tonnes',text:'of basil and chives a year, under a signed letter of intent with a European herb buyer'},
    {value:500,unit:' m²',text:'of school land for each parent, farmed part-time, earning many times what maize and beans do'},
    {value:2,unit:' counties',text:"Kajiado and Murang'a county governments are on board, with schools chosen in both"},
    {value:4,unit:' tonnes',text:"of onions from our first school farm, which paid 23 local women and put money into the school's feeding fund"},
  ],
  audiences: [
    {href:'/buyers/',label:'I buy fresh herbs',text:'See what we grow, when samples are ready and how we pack.'},
    {href:'/funders/',label:'I fund or supply',text:'See the model, what parents earn and where partners fit.'},
    {href:'/schools/',label:'I represent a school',text:'See what a school needs to join and what it keeps.'},
    {href:'/impact/',label:'I want to see the impact',text:'See what changes for pupils, parents and their families.'},
    {href:'/about/',label:'I want the full story',text:'How a school uniform led to a school farm, and who is behind it.'},
  ],
  firstFarm: 'At Oloosirkon Primary School near Nairobi we turned about half a hectare of unused school land into an irrigated farm, harvested four tonnes of onions and gave paid work to 23 women from the community. The crop was sold at the local market and the money went into the school\'s feeding fund. The school still farms the land.',
  lessons: "It also showed us what goes wrong. Onion prices moved between planting and harvest, and the crop was easy to steal and sell. So the network grows herbs for export, agrees a buyer before planting, and brings the community in from the start, with a steering committee, meetings before work begins and every month, and a fence and night guard.",
  priorities: [
    {title:'Meals children can rely on',text:'A nutritious lunch every school day, paid for by what the land earns rather than a one-off donation.'},
    {title:'More income for families',text:'Parents switch from maize and beans to herbs for export and keep many times more. It is income most of these families have never had.'},
    {title:'A farm to learn from',text:'Pupils grow up beside a working farm and learn to grow food on their school\'s 4-K plot.'}
  ],
  team: [
    {key:'matthew',name:'Matthew Benjamin',role:'Founder',bio:"Matthew has built three seven-figure businesses since 2012. Since 2020 he has self-funded work with schools in Kenya and Togo, including more than 4,000 free school uniforms, water tanks and SFN's first school farm at Oloosirkon in Kajiado."},
    {key:'kewin',name:'Kewin Ombira',role:'Head of Operations',bio:"Kewin has spent twenty years on Kenyan export farms, most recently three years as farm manager of a herb farm. Before that he ran the nursery and production on a vegetable and herb export farm. He is trained in integrated pest management, food safety and HACCP."},
  ],
  advisors: [
    {key:'margaret',name:'Margaret Komen',role:'Founder & CEO, Mace Foods',bio:"Margaret built Mace Foods into one of Kenya's leading chilli processors. It buys from more than 2,500 smallholder farmers and exports to Europe."},
    {key:'denis',name:'Denis Karema',role:'Founder & CEO, SokoFresh',bio:"Denis founded SokoFresh, which gives smallholder farmers solar-powered cold rooms they pay for by the kilo, so less of their harvest is lost. SokoFresh won the 2022 Ashden Award for Energising Agriculture."},
  ],
  contact: "If you run a public school with land, we'd like to see it. If you fund school meals or agriculture, we'd like to show you how the model works. If you buy herbs or fresh produce, or supply irrigation, finance or farm inputs, we'd like to work with you.",
} as const;
