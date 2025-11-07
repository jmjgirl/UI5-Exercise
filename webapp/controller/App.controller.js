sap.ui.define([
    "sap/ui/core/mvc/Controller"
    // "sap/m/MessageBox"
], function(Controller) {
    "use strict";

    return Controller.extend("com.training.exercise3.controller.App", {

        onInit: function(){
            this.getView().addStyleClass(this.getOwnerComponent().getContentDensityClass());
        }

    });
});