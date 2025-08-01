var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Ensembledespointskaya_1 = new ol.format.GeoJSON();
var features_Ensembledespointskaya_1 = format_Ensembledespointskaya_1.readFeatures(json_Ensembledespointskaya_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Ensembledespointskaya_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Ensembledespointskaya_1.addFeatures(features_Ensembledespointskaya_1);
cluster_Ensembledespointskaya_1 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Ensembledespointskaya_1
});
var lyr_Ensembledespointskaya_1 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Ensembledespointskaya_1, 
                style: style_Ensembledespointskaya_1,
                popuplayertitle: 'Ensemble des points kaya',
                interactive: true,
                title: '<img src="styles/legend/Ensembledespointskaya_1.png" /> Ensemble des points kaya'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_Ensembledespointskaya_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Ensembledespointskaya_1];
lyr_Ensembledespointskaya_1.set('fieldAliases', {'NOM': 'NOM', 'X (m)': 'X (m)', 'Y (m)': 'Y (m)', 'LATIDUDE D': 'LATIDUDE D', 'LONGITUDE': 'LONGITUDE', 'Da': 'Da', 'e': 'e', 'NATURE': 'NATURE', 'EMPLAMENT': 'EMPLAMENT', 'field_10': 'field_10', 'field_11': 'field_11', 'field_12': 'field_12', 'field_13': 'field_13', });
lyr_Ensembledespointskaya_1.set('fieldImages', {'NOM': 'TextEdit', 'X (m)': 'Range', 'Y (m)': 'Range', 'LATIDUDE D': 'TextEdit', 'LONGITUDE': 'TextEdit', 'Da': '', 'e': '', 'NATURE': 'TextEdit', 'EMPLAMENT': 'TextEdit', 'field_10': '', 'field_11': '', 'field_12': '', 'field_13': '', });
lyr_Ensembledespointskaya_1.set('fieldLabels', {'NOM': 'header label - visible with data', 'X (m)': 'no label', 'Y (m)': 'no label', 'LATIDUDE D': 'inline label - always visible', 'LONGITUDE': 'no label', 'Da': 'no label', 'e': 'no label', 'NATURE': 'no label', 'EMPLAMENT': 'no label', 'field_10': 'no label', 'field_11': 'no label', 'field_12': 'no label', 'field_13': 'no label', });
lyr_Ensembledespointskaya_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});