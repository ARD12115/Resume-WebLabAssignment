try{var t=localStorage.getItem('theme');if(t)document.documentElement.setAttribute('data-theme',t);}catch(e){}
$(function(){
  $('#site-header').load('partials/header.html',function(){
    var page=location.pathname.split('/').pop()||'index.html';
    $('#nav a[href="'+page+'"]').addClass('active').attr('aria-current','page');
    $('#menu-btn').on('click',function(){
      var open=$('#nav').toggleClass('open').hasClass('open');
      $(this).attr('aria-expanded',open);
    });
    $('#theme-btn').on('click',function(){
      var next=$('html').attr('data-theme')==='dark'?'light':'dark';
      $('html').attr('data-theme',next);
      try{localStorage.setItem('theme',next);}catch(e){}
    });
  });
  $('#site-footer').load('partials/footer.html');
  $('.bar span').each(function(){$(this).animate({width:$(this).data('w')+'%'},900);});
  $('a[href^="#"]').on('click',function(e){
    var el=$($(this).attr('href'));
    if(el.length){e.preventDefault();$('html,body').animate({scrollTop:el.offset().top-70},400);}
  });
  $('#print-btn').on('click',function(){window.print();});
  $('#contact-form').on('submit',function(e){
    e.preventDefault();
    var ok=$.trim($('#cname').val())&&/^\S+@\S+\.\S+$/.test($('#cmail').val())&&$.trim($('#cmsg').val());
    $('#form-msg').text(ok?'Thanks! Your message is ready to send (demo form).':'Please fill all fields with a valid email.');
  });
});
