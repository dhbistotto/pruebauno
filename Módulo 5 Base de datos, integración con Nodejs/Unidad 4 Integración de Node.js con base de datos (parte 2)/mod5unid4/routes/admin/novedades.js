    var express = require('express');
    var router = express.Router();
    var usuariosModel = require('./../../models/usuariosModel');
    
    /* diseño de formulario. */
    router.get('/', function(req, res, next) {
      res.render('admin/novedades', { 
        layout: 'admin/layout',
        usuario:req.session.nombre
    });
    }); //cierra incial

    module.exports = router;
    