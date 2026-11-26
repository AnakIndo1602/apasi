const companies = [
  {name:'NVIDIA',short:'N',industry:'Technology',location:'United States',city:'Santa Clara, CA',salary:284500,low:190000,high:410000,color:'#eaf4e5',ink:'#70a83e'},
  {name:'Netflix',short:'N',industry:'Technology',location:'United States',city:'Los Gatos, CA',salary:276200,low:185000,high:395000,color:'#fff0f0',ink:'#df303b'},
  {name:'Jane Street',short:'JS',industry:'Finance',location:'United States',city:'New York, NY',salary:268700,low:190000,high:390000,color:'#eaf0fb',ink:'#4164a7'},
  {name:'Google',short:'G',industry:'Technology',location:'United States',city:'Mountain View, CA',salary:251300,low:165000,high:365000,color:'#f1f3fc',ink:'#4285f4'},
  {name:'Meta',short:'∞',industry:'Technology',location:'United States',city:'Menlo Park, CA',salary:248900,low:160000,high:360000,color:'#eaf3ff',ink:'#1677dd'},
  {name:'Stripe',short:'S',industry:'Finance',location:'United States',city:'San Francisco, CA',salary:241600,low:160000,high:355000,color:'#f0edff',ink:'#6654c0'},
  {name:'Apple',short:'A',industry:'Technology',location:'United States',city:'Cupertino, CA',salary:235800,low:150000,high:340000,color:'#f1f2f2',ink:'#424a46'},
  {name:'Datadog',short:'D',industry:'Technology',location:'United States',city:'New York, NY',salary:229400,low:150000,high:330000,color:'#fff0e9',ink:'#d06a38'},
  {name:'Eli Lilly',short:'L',industry:'Healthcare',location:'United States',city:'Indianapolis, IN',salary:221800,low:145000,high:320000,color:'#fff0f2',ink:'#bb4f69'},
  {name:'Palantir',short:'P',industry:'Technology',location:'United States',city:'Denver, CO',salary:218300,low:145000,high:315000,color:'#eff0ed',ink:'#353c36'},
  {name:'McKinsey & Company',short:'M',industry:'Consulting',location:'Switzerland',city:'Zurich',salary:212600,low:145000,high:305000,color:'#eaf2f8',ink:'#446d88'},
  {name:'Citadel',short:'C',industry:'Finance',location:'United States',city:'Miami, FL',salary:209800,low:145000,high:300000,color:'#fff4e5',ink:'#ad7629'},
  {name:'ASML',short:'A',industry:'Technology',location:'Netherlands',city:'Veldhoven',salary:203500,low:135000,high:290000,color:'#eaf4f5',ink:'#367782'},
  {name:'Arm',short:'a',industry:'Technology',location:'United Kingdom',city:'Cambridge',salary:197400,low:130000,high:285000,color:'#eef3e5',ink:'#698a42'},
  {name:'Roche',short:'R',industry:'Healthcare',location:'Switzerland',city:'Basel',salary:191200,low:128000,high:275000,color:'#f9ecea',ink:'#a45245'},
  {name:'Adyen',short:'A',industry:'Finance',location:'Netherlands',city:'Amsterdam',salary:184600,low:120000,high:265000,color:'#e9f4f2',ink:'#418274'},
  {name:'Reliance Industries',short:'R',industry:'Energy',location:'India',city:'Mumbai',salary:178300,low:110000,high:250000,color:'#f0ecfb',ink:'#7254a4'},
  {name:'Shopify',short:'S',industry:'Technology',location:'Canada',city:'Ottawa',salary:172800,low:112000,high:245000,color:'#eff5e8',ink:'#60823e'},
  {name:'DBS Bank',short:'D',industry:'Finance',location:'Singapore',city:'Singapore',salary:168900,low:108000,high:240000,color:'#fbeeed',ink:'#b74f4a'},
  {name:'SAP',short:'S',industry:'Technology',location:'Germany',city:'Walldorf',salary:163500,low:105000,high:232000,color:'#e8f1fa',ink:'#3d73a8'}
];
const rows = document.getElementById('companyRows');
const searchInput = document.getElementById('searchInput');
const locationFilter = document.getElementById('locationFilter');
const industryFilter = document.getElementById('industryFilter');
const sortSelect = document.getElementById('sortSelect');
const emptyState = document.getElementById('emptyState');
const numberFormat = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
function compactMoney(value){return '$'+Math.round(value/1000)+'k'}
function render(){
  const query=searchInput.value.trim().toLowerCase();
  const location=locationFilter.value;
  const industry=industryFilter.value;
  let filtered=companies.filter(company=>{
    const matchesText=`${company.name} ${company.industry} ${company.location} ${company.city}`.toLowerCase().includes(query);
    return matchesText&&(location==='all'||company.location===location)&&(industry==='all'||company.industry===industry);
  });
  const sort=sortSelect.value;
  filtered.sort((a,b)=>sort==='salary-asc'?a.salary-b.salary:sort==='name-asc'?a.name.localeCompare(b.name):b.salary-a.salary);
  rows.innerHTML=filtered.map((company,index)=>`<tr>
    <td class="rank-col"><span class="rank-number">${String(index+1).padStart(2,'0')}</span></td>
    <td><div class="company-cell"><span class="company-logo" style="background:${company.color};color:${company.ink}">${company.short}</span><span class="company-info"><b>${company.name}</b><small>${company.city}</small></span></div></td>
    <td><span class="industry-tag">${company.industry}</span></td>
    <td class="location-cell">${flagFor(company.location)} ${company.location}</td>
    <td><span class="salary-value">${numberFormat.format(company.salary)}</span></td>
    <td class="range-cell">${compactMoney(company.low)} – ${compactMoney(company.high)}</td>
    <td class="row-arrow">↗</td>
  </tr>`).join('');
  emptyState.hidden=filtered.length>0;
  document.querySelector('.table-scroll').style.display=filtered.length?'block':'none';
  document.getElementById('resultsCount').textContent=`${filtered.length} ${filtered.length===1?'company':'companies'}`;
  document.getElementById('showingText').textContent=filtered.length?`Showing ${filtered.length} of ${companies.length} sample companies`:'No companies to show';
}
function flagFor(country){return ({'United States':'🇺🇸','United Kingdom':'🇬🇧','Switzerland':'🇨🇭','Singapore':'🇸🇬','India':'🇮🇳','Germany':'🇩🇪','Canada':'🇨🇦','Netherlands':'🇳🇱'})[country]||'🌐'}
[searchInput,locationFilter,industryFilter,sortSelect].forEach(control=>control.addEventListener(control===searchInput?'input':'change',render));
document.querySelectorAll('.chip').forEach(button=>button.addEventListener('click',()=>{
  industryFilter.value=button.dataset.industry;
  document.querySelectorAll('.chip').forEach(chip=>chip.classList.toggle('active',chip===button));
  render();
}));
industryFilter.addEventListener('change',()=>document.querySelectorAll('.chip').forEach(chip=>chip.classList.toggle('active',chip.dataset.industry===industryFilter.value)));
document.getElementById('resetFilters').addEventListener('click',()=>{
  searchInput.value='';locationFilter.value='all';industryFilter.value='all';sortSelect.value='salary-desc';
  document.querySelectorAll('.chip').forEach(chip=>chip.classList.toggle('active',chip.dataset.industry==='all'));
  render();
});
document.addEventListener('keydown',event=>{
  if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==='k'){event.preventDefault();searchInput.focus();}
  if(event.key==='Escape'&&document.activeElement===searchInput){searchInput.value='';searchInput.blur();render();}
});
render();
