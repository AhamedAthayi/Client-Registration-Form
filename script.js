var SHEETS_URL = 'https://script.google.com/macros/s/AKfycbytMNgUKrxf06cwbixqUinLkSVHQPTBdbtr1Efr3MA99NirCLQKK6ltP3VDE5W-KGLj/exec';

function g(id){return document.getElementById(id);}
function val(id){var e=g(id);return e?e.value.trim():'';}
function liveOk(iid,fid,fn){var f=g(fid);if(f&&fn(val(iid)))f.classList.remove('inv');}

function validate(){
  var ok=true;
  function chk(id,fid,fn){var f=g(fid);if(!f)return;if(fn(val(id))){f.classList.remove('inv');}else{f.classList.add('inv');ok=false;}}
  chk('fname','f-fname',function(v){return v.length>0;});
  chk('lname','f-lname',function(v){return v.length>0;});
  chk('email','f-email',function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);});
  chk('phone','f-phone',function(v){return v.length>=7;});
  chk('company','f-company',function(v){return v.length>0;});
  chk('service','f-service',function(v){return v.length>0;});
  if(!g('terms').checked){alert('Please accept the Terms & Conditions to continue.');ok=false;}
  return ok;
}

function submitForm(){
  if(!validate())return;
  g('step1').classList.add('done');g('step1').classList.remove('active');
  g('step2').classList.add('done');
  g('step3').classList.add('active');
  g('successName').textContent=val('fname')+' '+val('lname');
  var formData={
    fname:val('fname'),lname:val('lname'),email:val('email'),phone:val('phone'),
    address:val('address'),company:val('company'),role:val('role'),service:val('service'),
    contact:val('contact'),notes:val('notes'),source:val('source'),referral:val('referral')
  };
  fetch(SHEETS_URL,{method:'POST',body:JSON.stringify(formData)});
  g('overlay').classList.add('show');
}

function closeSuccess(){
  g('overlay').classList.remove('show');
  ['fname','lname','email','phone','address','company','role','service','contact','notes','source','referral'].forEach(function(id){
    var e=g(id);if(e)e.value='';
    var f=g('f-'+id);if(f)f.classList.remove('inv');
  });
  g('terms').checked=false;
  g('step1').classList.remove('done');g('step1').classList.add('active');
  g('step2').classList.remove('done');g('step3').classList.remove('active');
}
