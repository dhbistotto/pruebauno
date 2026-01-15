    var express = require('express');
    var router = express.Router();
    var usuariosModel = require('./../../models/usuariosModel');
    
    /* diseño de formulario. */
    router.get('/', function(req, res, next) {
      res.render('admin/login', { 
       layout: 'admin/layout' });
    });
    

    /* Destruir sessiones */
    router.get('/logout', function(req, res, next) {
      req.session.destroy(); //destruir la variable de session(id, usuario  )
      res.render('admin/login', {
          layout: 'admin/layout' 
      });
    }); //cierro logout


    /* procesar el formulario. */

    router.post('/',async(req,res,next) =>{
      try {
          var usuario = req.body.usuario;
          var password = req.body.password; 
          var data = await usuariosModel.getuserbyusernameandpassword(usuario,password);

          if (data != undefined) {
            //req.session.id_usuario = data.id;
            //req.session.nombre = data.usuario;
            
            res.redirect('/admin/novedades');
         } else {
          res.render('admin/login', {
            layout: 'admin/layout',
            Error: true 
          });            
         }
      } catch (Error) {
        console.log(Error);
      } //cierro catch
    });  module.exports = router; //cierro router.post