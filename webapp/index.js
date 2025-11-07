sap.ui.define(["sap/ui/core/ComponentContainer"], function(ComponentContainer) {
    "use strict";

    var oContainer = new ComponentContainer({
        id: "container",
        name: "com.training.exercise3",
        manifest: true,
        async: true,
        settings: {
            id: "com.training.exercise3"
        }
    });
    oContainer.placeAt("content");

    // XMLView.create({
    //     id: "App",
    //     viewName: "com.training.exercise3.view.App"
    // }).then( function(oView){
    //     oView.placeAt("content");
    // });
    // new Text({ text: "Hello World!!!" }).placeAt("content");
});