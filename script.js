function mailtoSubmit(e){
  e.preventDefault();
  const f = e.target;
  const name = encodeURIComponent(f.name?.value || '');
  const email = encodeURIComponent(f.email?.value || '');
  const org = encodeURIComponent(f.organisation?.value || '');
  const msg = encodeURIComponent(f.message?.value || '');
  const subject = `Website enquiry from ${decodeURIComponent(name)}`;
  const body = `Name: ${decodeURIComponent(name)}\nEmail: ${decodeURIComponent(email)}\nOrganisation: ${decodeURIComponent(org)}\n\nMessage:\n${decodeURIComponent(msg)}`;
  window.location.href = `mailto:info@emanzini.co.uk?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return false;
}