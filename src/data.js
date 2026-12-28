import img0 from './assets/0.webp'
import img1 from './assets/1.webp'
import img2 from './assets/2.webp'
import img3 from './assets/3.webp'
import img4 from './assets/4.webp'
import img5 from './assets/5.webp'
import img6 from './assets/6.webp'
import img7 from './assets/7.webp'
import img8 from './assets/8.webp'
import dgLogo from './assets/dg-logo.webp'
import portrait from './assets/sai-portrait.webp'
import howIWork from './assets/how-i-work-3d.webp'
import manamPoster from './assets/manam-poster.webp'

// Served from public/Sai-Dileep-Pydipati.pdf for reliable downloads in every browser
export const resume = '/Sai-Dileep-Pydipati.pdf'

// Update these fields with your verified contact details and form endpoint
export const contact = {
  location: 'Hyderabad, India',
  office: 'Pragati Nager, Hyderabad',
  agency: 'Digital Growth',
  agencyUrl: 'https://startup-theta-five.vercel.app/',
  email: 'digilgrowth2026@gmail.com',
  phone: '+91 80082 32418',
  formEndpoint: '',   // e.g. 'https://formspree.io/f/your-form-id' or Web3Forms URL
}
export const contactEmail = contact.email

export { dgLogo, portrait, howIWork, manamPoster }
export const images = [img0, img1, img8, img3, img6, img7, img4, img5, img2]

export const roles=[["Vcube Software Solutions","Digital Marketing Specialist"],["Wipro","Content Reviewer"],["HoneeyyGroups","Senior SEO Executive"],["Cenetri Publishing Group","Associate Program Coordinator"],["Omics International","Program Coordinator"],["Virtual Associates","UI Front-End Developer"],["Vertex Customer Management","Business Associate"]]

// Optional 6th item: website URL (shown in modal). Optional 7th item: true to redirect directly from the project card.
export const projects=[
['Reviva Clinics','Healthcare','Search, social & paid campaigns','I connected search strategy with social and paid campaigns for a clinic offering aesthetic and dental care. I managed photoshoots, produced videos and edited campaign content.','SEO, AEO, GEO, Meta Ads, social media and video production','https://www.revivaclinics.in/',true],
['Skillora','Education','1,200+ organic followers','I designed and developed the training website, wrote course content and managed social media alongside Meta campaigns. The account gained 1,200+ organic followers, with selected videos reaching 12,000–15,000 people.','Website development, SEO, copywriting, social strategy and Meta Ads','https://www.skillora.co.in/',true],
['Smart Vakheel AI','Legal technology','AI-assisted video production','I used AI-assisted production and video editing to create social videos for Instagram and YouTube.','AI video creation, content production and editing','https://www.instagram.com/smartvakheel.ai?cnvx=MXVxeHRuYzF1ajN4dw==',true],
['Zamindars Restaurant','Food & hospitality','Branding, website & food photography','I designed the logo and website, photographed the restaurant and its dishes, and filmed the cooking process to show guests how the food comes together.','Brand identity, website development, photography and video','http://zamindarshyderabad.com/',true],
['Jagruthi Textiles','Textiles','Social design & video editing','I created graphics and edited videos for the textile brand’s Instagram presence.','Graphic design, social media creatives and video editing','https://www.instagram.com/jagrutitextech?fqnt=MW5obTJ3NzExYmM3MQ==',true],
['Isha Global Immigration Services','Immigration consulting','Branding & website development','I designed a logo and built a website that gave the immigration consultancy a consistent visual identity across its digital presence.','Logo design, brand identity and website development','https://www.ishaimmigration.com/',true],
['Aadhira Reality','Real estate','Logo design & website','I created the logo and brought the visual identity into a website presenting the real estate business.','Logo design, brand identity and web development','https://aadhirareality.com/',true],
['Bacham Infra','Infrastructure','Brand identity & web development','I developed a visual identity and built a website to introduce the company’s real estate and infrastructure work.','Logo design, branding and website development','https://bachaminfra.com/',true],
['Network eLabs','IT & networking · 2016','10 keywords ranked #1 in 3 months','I managed organic search for this networking business. Within three months, ten target keywords reached the first position in search results.','Search engine optimization','https://networkelabs.com/',true]]

export const categories=[
['Logo Design',[3,6,7,5],'M12 2 2 20h20ZM8 17l4-7 4 7'],
['Brand Identity',[6,7,5,3],'M12 2 2 8l10 6 10-6ZM2 12l10 6 10-6M2 16l10 6 10-6'],
['Social Media Creatives',[4,1,0],'M3 3H21V21H3ZM3 16l6-6 5 5 3-3 4 4M16 6a1 1 0 1 0 .1 0'],
['AI Video Production',[2],'M3 5H21V19H3ZM10 9v6l5-3Z'],
['SEO, AEO & GEO',[0,1,8],'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM21 21l-4.35-4.35M11 8v6M8 11h6'],
['Google Ads & Meta Ads',[0,1],'M3 11l14-6v14L3 13v-2ZM17 9a3 3 0 0 1 0 6M6 14l1.5 5h3L9 14'],
['Branding & web development',[3,5,6,7,1],'M4 5h16v14H4ZM4 9h16M9 13l-2 2 2 2M15 13l2 2-2 2']]

export const stats=[[9,'','Years of experience','M5 8a7 7 0 1 0 14 0 7 7 0 1 0-14 0M7 13l-2 9 5-3 2 2 2-2 5 3-2-9M10 8l1 1 3-3'],[45,'+','Client projects','M2 7h20v14H2ZM8 7V3h8v4M2 11q10 5 20 0M12 12v3'],[100,'K+','Organic followers','M5 8a4 4 0 1 0 8 0 4 4 0 1 0-8 0M2 21v-2q0-5 7-5t7 5v2M16 4q7 4 0 8M18 15q4 1 4 6'],[30,'M','Peak video reach','M2 20V4M2 20h20M5 15l5-6 4 3 7-8M15 4h6v6']]

