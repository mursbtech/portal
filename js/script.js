// Cole aqui os seus endereços
const LINKS={
  portfolio:'https://claude.ai/artifact/C9mKaMKuGGePVmTPdgPezN',
  projetos:'https://claude.ai/artifact/C9mKaMKuGGePVmTPdgPezN#projetos',
  github:'',
  linkedin:'',
  instagram:'',
  email:'mailto:msborges061@yahoo.com'
};
document.querySelectorAll('[data-net]').forEach(a=>{const u=LINKS[a.dataset.net];if(u){a.href=u;if(u.startsWith('http')){a.target='_blank';a.rel='noopener'}}});
document.getElementById('copy').onclick=()=>{
  const mail=LINKS.email.replace('mailto:',''),n=document.getElementById('note');
  navigator.clipboard.writeText(mail).then(()=>n.textContent='E-mail copiado: '+mail).catch(()=>n.textContent=mail);
};
