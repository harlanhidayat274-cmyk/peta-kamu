var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_DesaIndonesia_1 = new ol.format.GeoJSON();
var features_DesaIndonesia_1 = format_DesaIndonesia_1.readFeatures(json_DesaIndonesia_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaIndonesia_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaIndonesia_1.addFeatures(features_DesaIndonesia_1);
var lyr_DesaIndonesia_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaIndonesia_1, 
                style: style_DesaIndonesia_1,
                popuplayertitle: 'Desa Indonesia',
                interactive: true,
                title: '<img src="styles/legend/DesaIndonesia_1.png" /> Desa Indonesia'
            });
var format_DesaIndonesia_2 = new ol.format.GeoJSON();
var features_DesaIndonesia_2 = format_DesaIndonesia_2.readFeatures(json_DesaIndonesia_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaIndonesia_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaIndonesia_2.addFeatures(features_DesaIndonesia_2);
var lyr_DesaIndonesia_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaIndonesia_2, 
                style: style_DesaIndonesia_2,
                popuplayertitle: 'Desa Indonesia',
                interactive: true,
                title: '<img src="styles/legend/DesaIndonesia_2.png" /> Desa Indonesia'
            });
var format_jalan_3 = new ol.format.GeoJSON();
var features_jalan_3 = format_jalan_3.readFeatures(json_jalan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalan_3.addFeatures(features_jalan_3);
var lyr_jalan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalan_3, 
                style: style_jalan_3,
                popuplayertitle: 'jalan',
                interactive: true,
                title: '<img src="styles/legend/jalan_3.png" /> jalan'
            });
var format_bangunan_4 = new ol.format.GeoJSON();
var features_bangunan_4 = format_bangunan_4.readFeatures(json_bangunan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bangunan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bangunan_4.addFeatures(features_bangunan_4);
var lyr_bangunan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bangunan_4, 
                style: style_bangunan_4,
                popuplayertitle: 'bangunan',
                interactive: true,
                title: '<img src="styles/legend/bangunan_4.png" /> bangunan'
            });
var format_titik2_5 = new ol.format.GeoJSON();
var features_titik2_5 = format_titik2_5.readFeatures(json_titik2_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_titik2_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_titik2_5.addFeatures(features_titik2_5);
var lyr_titik2_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_titik2_5, 
                style: style_titik2_5,
                popuplayertitle: 'titik 2',
                interactive: true,
                title: '<img src="styles/legend/titik2_5.png" /> titik 2'
            });
var format_Book3_6 = new ol.format.GeoJSON();
var features_Book3_6 = format_Book3_6.readFeatures(json_Book3_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Book3_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Book3_6.addFeatures(features_Book3_6);
var lyr_Book3_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Book3_6, 
                style: style_Book3_6,
                popuplayertitle: 'Book3',
                interactive: true,
                title: '<img src="styles/legend/Book3_6.png" /> Book3'
            });
var format_titik_7 = new ol.format.GeoJSON();
var features_titik_7 = format_titik_7.readFeatures(json_titik_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_titik_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_titik_7.addFeatures(features_titik_7);
var lyr_titik_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_titik_7, 
                style: style_titik_7,
                popuplayertitle: 'titik',
                interactive: true,
                title: '<img src="styles/legend/titik_7.png" /> titik'
            });

lyr_GoogleMaps_0.setVisible(true);lyr_DesaIndonesia_1.setVisible(true);lyr_DesaIndonesia_2.setVisible(true);lyr_jalan_3.setVisible(true);lyr_bangunan_4.setVisible(true);lyr_titik2_5.setVisible(true);lyr_Book3_6.setVisible(true);lyr_titik_7.setVisible(true);
var layersList = [lyr_GoogleMaps_0,lyr_DesaIndonesia_1,lyr_DesaIndonesia_2,lyr_jalan_3,lyr_bangunan_4,lyr_titik2_5,lyr_Book3_6,lyr_titik_7];
lyr_DesaIndonesia_1.set('fieldAliases', {'id': 'id', 'jalan': 'jalan', });
lyr_DesaIndonesia_2.set('fieldAliases', {'id': 'id', 'jalan': 'jalan', });
lyr_jalan_3.set('fieldAliases', {'id': 'id', 'jalan': 'jalan', });
lyr_bangunan_4.set('fieldAliases', {'id': 'id', 'bangunan': 'bangunan', 'foto': 'foto', });
lyr_titik2_5.set('fieldAliases', {'no': 'no', 'EAST (E)': 'EAST (E)', 'SOUTH (S)': 'SOUTH (S)', 'NAMA TEMPA': 'NAMA TEMPA', 'ket': 'ket', 'foto': 'foto', });
lyr_Book3_6.set('fieldAliases', {'no': 'no', 'EAST (E)': 'EAST (E)', 'SOUTH (S)': 'SOUTH (S)', 'NAMA TEMPA': 'NAMA TEMPA', 'ket': 'ket', 'foto': 'foto', });
lyr_titik_7.set('fieldAliases', {'NO': 'NO', 'EAST (E)': 'EAST (E)', 'SOUTH (S)': 'SOUTH (S)', 'NAMA TEMPA': 'NAMA TEMPA', 'KET': 'KET', 'foto': 'foto', });
lyr_DesaIndonesia_1.set('fieldImages', {'id': 'TextEdit', 'jalan': 'TextEdit', });
lyr_DesaIndonesia_2.set('fieldImages', {'id': '', 'jalan': '', });
lyr_jalan_3.set('fieldImages', {'id': 'TextEdit', 'jalan': 'TextEdit', });
lyr_bangunan_4.set('fieldImages', {'id': 'TextEdit', 'bangunan': 'TextEdit', 'foto': 'ExternalResource', });
lyr_titik2_5.set('fieldImages', {'no': 'TextEdit', 'EAST (E)': 'TextEdit', 'SOUTH (S)': 'TextEdit', 'NAMA TEMPA': 'TextEdit', 'ket': 'TextEdit', 'foto': 'ExternalResource', });
lyr_Book3_6.set('fieldImages', {'no': '', 'EAST (E)': 'TextEdit', 'SOUTH (S)': 'TextEdit', 'NAMA TEMPA': '', 'ket': '', 'foto': '', });
lyr_titik_7.set('fieldImages', {'NO': 'TextEdit', 'EAST (E)': 'TextEdit', 'SOUTH (S)': 'TextEdit', 'NAMA TEMPA': 'TextEdit', 'KET': 'TextEdit', 'foto': 'ExternalResource', });
lyr_DesaIndonesia_1.set('fieldLabels', {'id': 'no label', 'jalan': 'no label', });
lyr_DesaIndonesia_2.set('fieldLabels', {'id': 'no label', 'jalan': 'no label', });
lyr_jalan_3.set('fieldLabels', {'id': 'no label', 'jalan': 'no label', });
lyr_bangunan_4.set('fieldLabels', {'id': 'no label', 'bangunan': 'no label', 'foto': 'no label', });
lyr_titik2_5.set('fieldLabels', {'no': 'no label', 'EAST (E)': 'no label', 'SOUTH (S)': 'no label', 'NAMA TEMPA': 'no label', 'ket': 'no label', 'foto': 'no label', });
lyr_Book3_6.set('fieldLabels', {'no': 'no label', 'EAST (E)': 'no label', 'SOUTH (S)': 'no label', 'NAMA TEMPA': 'no label', 'ket': 'no label', 'foto': 'no label', });
lyr_titik_7.set('fieldLabels', {'NO': 'no label', 'EAST (E)': 'no label', 'SOUTH (S)': 'no label', 'NAMA TEMPA': 'no label', 'KET': 'no label', 'foto': 'no label', });
lyr_titik_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});