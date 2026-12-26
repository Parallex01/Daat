export const services = [
  {
    id:'checkup', title:'Dental Check-ups', short:'Understand your oral health, discuss concerns and plan the right next step.', category:'Preventive care', duration:'Usually one assessment visit', image:'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1000&q=85', area:'whole',
    detail:'A dental check-up helps a dentist assess your teeth, gums and overall oral health. The visit may include a review of your dental history and X-rays only when clinically indicated.',
    treatments:['Routine oral examination','Tooth decay assessment','Gum health assessment','Oral cancer screening','Dental X-rays when indicated','Personalised oral-health advice'],
    journey:['Share your concern and dental history','Dental examination of teeth, gums and soft tissues','X-rays or other tests only if needed','Discuss findings and suitable options','Agree on a review or treatment plan'],
    frequency:'Many people are reviewed around every 6 months, but the right interval depends on individual risk and the dentist’s recommendation.',
    aftercare:['Continue brushing twice daily with fluoride toothpaste.','Clean between your teeth daily.','Follow the review interval recommended by your dentist.'],
    symptoms:['routine','pain','sensitivity','bleeding','bad-breath','cavity','swelling']
  },
  {
    id:'cleaning', title:'Scaling & Polishing', short:'Professional removal of plaque, tartar and surface stains to support gum health.', category:'Preventive care', duration:'Depends on deposits and gum health', image:'/images/services/cleaning.png', area:'gums',
    detail:'Professional cleaning removes plaque and hardened deposits that home brushing cannot remove. The dentist or dental hygienist will assess gum health and explain whether routine or deeper cleaning is appropriate.',
    treatments:['Routine supragingival scaling','Ultrasonic scaling','Manual scaling where needed','Subgingival/deep cleaning when clinically indicated','Polishing when suitable','Stain removal'],
    journey:['Gum and deposit assessment','Discuss sensitivity and gum concerns','Scaling to remove plaque and tartar','Polishing if appropriate','Personalised brushing and interdental-cleaning advice','Review timing based on gum health'],
    frequency:'Cleaning intervals vary. Some people need it every 6 months, while others may need more frequent periodontal maintenance as advised by their clinician.',
    aftercare:['Mild temporary sensitivity may occur.','Follow the clinician’s advice about eating and drinking after cleaning.','Use a soft-bristled toothbrush and clean between teeth daily.','Contact the clinic if bleeding, pain or swelling is persistent or worsening.'],
    symptoms:['bleeding','bad-breath','stains','swelling','routine']
  },
  {
    id:'fillings', title:'Dental Fillings', short:'Restore teeth affected by cavities or small areas of damage after an assessment.', category:'Restorative care', duration:'Often one visit; depends on the tooth', image:'/images/services/fillings.png', area:'tooth',
    detail:'A filling restores a tooth after decay or minor damage has been assessed and treated. The dentist will explain the material and restoration best suited to the tooth.',
    treatments:['Tooth-coloured composite fillings','Glass ionomer cement (GIC) fillings','Temporary fillings when required','Replacement of worn or damaged fillings','Small chipped-tooth restorations'],
    journey:['Examination and decay assessment','X-ray if clinically needed','Discuss filling material and options','Remove decay and place the restoration','Check bite and comfort','Review if symptoms persist'],
    frequency:'Many straightforward fillings are completed in one visit. Larger or complex restorations may need additional planning or visits.',
    aftercare:['Wait until numbness wears off before chewing to avoid biting your cheek or tongue.','Follow advice about eating if the tooth remains sensitive.','Avoid very hard foods on a newly treated tooth if advised.','Contact the dentist if your bite feels high or pain does not settle.'],
    symptoms:['cavity','pain','sensitivity','broken']
  },
  {
    id:'root-canal', title:'Root Canal Treatment', short:'Treatment for selected teeth with inflamed or infected pulp, followed by a suitable restoration.', category:'Restorative care', duration:'One or more visits depending on the case', image:'https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?auto=format&fit=crop&w=1000&q=85', area:'root',
    detail:'Root canal treatment may be recommended when the pulp inside a tooth is irreversibly inflamed or infected. A clinical examination and appropriate imaging are needed before deciding on treatment.',
    treatments:['Anterior tooth root canal','Premolar root canal','Molar root canal','Emergency assessment for dental pain','Root canal re-treatment assessment (refer if outside the treating dentist’s competence)'],
    journey:['Clinical examination and diagnostic tests','Dental X-ray when indicated','Discuss whether root canal treatment is appropriate','Clean and shape the root canal system','Seal the canal and place a suitable restoration','Plan a crown or other final restoration if needed','Arrange review if advised'],
    frequency:'The number of visits depends on the tooth, infection, anatomy and clinical complexity. The dentist will explain the likely schedule after examination.',
    aftercare:['Follow the dentist’s instructions and attend all planned visits.','Avoid chewing hard foods on the tooth until it has its final restoration.','Take medicines only as prescribed.','Seek prompt advice for increasing swelling, fever or worsening pain.'],
    symptoms:['pain','sensitivity','swelling','broken']
  },
  {
    id:'crowns', title:'Crowns & Bridges', short:'Custom restorations that can protect a weakened tooth or replace a missing tooth.', category:'Restorative care', duration:'Usually planned over multiple visits', image:'/images/services/crowns-bridges.png', area:'tooth',
    detail:'A crown covers and protects a tooth, while a bridge can replace one or more missing teeth by using supporting teeth or other suitable support. Suitability and material depend on a clinical assessment.',
    treatments:['Metal-ceramic (PFM) crowns','Zirconia crowns','All-ceramic crowns','Temporary crowns','Fixed dental bridges','Crown and bridge consultation'],
    journey:['Examination and assessment of supporting teeth','Discuss restoration types, material and alternatives','Prepare the tooth or supporting teeth if suitable','Take impressions or digital scans','Fit a temporary restoration if needed','Try-in, adjust and fit the final restoration','Review bite, comfort and cleaning routine'],
    frequency:'Usually requires more than one visit. Timing depends on the restoration, laboratory process and individual clinical needs.',
    aftercare:['Keep the restoration and surrounding gumline clean.','Use any recommended floss threader or interdental aid for bridges.','Avoid using teeth to open packets or bite very hard objects.','Contact the dentist if the crown or bridge feels loose, uncomfortable or damaged.'],
    symptoms:['broken','missing','pain','routine']
  },
  {
    id:'whitening', title:'Teeth Whitening', short:'A dentist-led assessment and suitable options for reducing tooth discolouration.', category:'Smile aesthetics', duration:'Varies by method and suitability', image:'/images/services/teeth-whitening.png', area:'front',
    detail:'Whitening may lighten natural tooth colour, but it is not suitable for everyone and does not change the colour of crowns, fillings or veneers. A dentist should check the cause of discolouration and oral health first.',
    treatments:['Whitening suitability consultation','Dentist-supervised in-clinic whitening','Dentist-prescribed take-home whitening trays','Assessment of surface stains and other causes of discolouration'],
    journey:['Discuss the reason for tooth discolouration and desired result','Examine teeth and gums and address active dental problems first','Discuss realistic outcomes, sensitivity and alternatives','Choose a dentist-supervised approach if suitable','Follow product-specific instructions','Review results and any sensitivity'],
    frequency:'Whitening is not a routine recurring appointment. Any repeat treatment should be discussed with the dentist and follow product guidance.',
    aftercare:['Follow the dentist’s instructions and do not overuse whitening products.','Temporary sensitivity can occur; tell your dentist if it is significant.','Maintain regular brushing and cleaning between teeth.','Do not use unregulated whitening products or household bleaching agents.'],
    symptoms:['stains','yellow','smile']
  }
]

export const symptomOptions = [
  {id:'pain',label:'Tooth pain or ache',help:'A tooth hurts, throbs or causes discomfort.'},
  {id:'sensitivity',label:'Sensitivity to hot, cold or sweet',help:'A sharp or lingering response while eating or drinking.'},
  {id:'bleeding',label:'Bleeding or tender gums',help:'Gums bleed while brushing or feel sore.'},
  {id:'swelling',label:'Swelling around a tooth or gum',help:'A swollen area, lump or facial swelling.'},
  {id:'cavity',label:'A visible hole or dark spot',help:'You have noticed a possible cavity or food getting stuck.'},
  {id:'broken',label:'Broken, chipped or missing tooth',help:'A tooth has chipped, cracked or is missing.'},
  {id:'bad-breath',label:'Persistent bad breath',help:'Bad breath or an unpleasant taste that keeps returning.'},
  {id:'stains',label:'Stains or yellow teeth',help:'You would like advice about tooth discolouration.'},
  {id:'smile',label:'I want to improve my smile',help:'You would like to discuss the appearance of your smile.'},
  {id:'routine',label:'No problem – routine check-up',help:'You want to maintain your oral health.'}
]

export const doctors = [
  { name:'Dr. Arjun Mehta', role:'Co-founder · General & Restorative Dentistry', qualification:'BDS, MDS (sample credentials)', experience:'10+ years (demo)', image:'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=1000&q=85', intro:'Dr. Arjun believes great dental care begins with listening. His approach combines clear explanations with thoughtful, individual treatment planning.', philosophy:'Make every patient feel informed, comfortable and included in decisions about their care.' },
  { name:'Dr. Aanya Mehta', role:'Co-founder · Aesthetic & Preventive Dentistry', qualification:'BDS, MDS (sample credentials)', experience:'8+ years (demo)', image:'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1000&q=85', intro:'Dr. Aanya is passionate about helping people feel confident in their oral-health routines and smile goals, with care that feels personal and reassuring.', philosophy:'Pair clinical care with empathy, education and a calm patient experience.' }
]
export const faqs = [
  ['How often should I visit a dentist?','Many people benefit from regular check-ups, but the right interval depends on their oral health and individual risk factors. Your dental professional can recommend a schedule.'],
  ['What should I bring to my first visit?','Bring any relevant dental or medical history, a list of current medicines, previous dental records if available, and questions you would like to discuss.'],
  ['Does a dental cleaning hurt?','A cleaning is generally comfortable, although sensitivity can vary. Let your dental professional know if you feel discomfort so they can adjust their approach.'],
  ['How can I care for my teeth at home?','Brush twice daily with fluoride toothpaste, clean between teeth daily, limit frequent sugary snacks and drinks, and follow your dentist’s advice.'],
  ['Can I book if I am unsure what treatment I need?','Absolutely. Choose “Not sure / Need guidance”. A real clinic would assess your concern before recommending care.']
]
