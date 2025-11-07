sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/syncStyleClass",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/m/MessageToast"
],
    /**
     * @param {typeof sap.ui.core.mvc.Controller} Controller
     */
    function (Controller, syncStyleClass, JSONModel, Filter, FilterOperator, MessageToast) {
        "use strict";

        return Controller.extend("com.training.exercise3.controller.Overview", {
            onInit: function(){
                var oModel = new JSONModel();
                this.getView().setModel(oModel, "customer");
            },

            onSave: function(){
                var oModelData = this.getView().getModel("customer").getData();
                var oResourceBundle = this.getView().getModel("i18n").getResourceBundle();

                if (oModelData.Discount === undefined) {
                    oModelData.Discount = 0;
                }

                this.byId("customerTable").getBinding("items").create({
                    "Form": oModelData.Form,
                    "CustomerName": oModelData.CustomerName,
                    "Discount": oModelData.Discount + "",
                    "Street": oModelData.Street,
                    "PostCode": oModelData.PostCode,
                    "City": oModelData.City,
                    "Country": oModelData.Country,
                    "Email": oModelData.Email,
                    "Telephone": oModelData.Telephone,
                }).created().then(function(){
                    MessageToast.show(oResourceBundle.getText("Customer is created"));
                });

            },

            onCloseDialog: function(){
                this.byId("dialog").close();
            },


            onCustomerChange: function(oEvent){
                var oBindingContext = oEvent.getParameter("listItem").getBindingContext();
                this.byId("bookingTable").setBindingContext(oBindingContext);
            },

            onFilterCustomers: function(oEvent){
                // build filter array
                var aFilter = [];
                var sQuery = oEvent.getParameter("query");
                if( sQuery && sQuery.length > 0){
                    aFilter.push(new Filter("CustomerName", FilterOperator.Contains, sQuery));
                }

                // filter binding
                var oTable = this.byId("customerTable");
                var oBinding = oTable.getBinding("items");
                oBinding.filter(aFilter);
            }

        });
    });
