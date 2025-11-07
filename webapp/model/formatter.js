sap.ui.define([], function() {
    return {
        classText: function(sText){
            switch (sText) {
                case "F":
                    return "First Class";
                case "Y":
                    return "Economy Class";
                case "C":
                    return "Business Class";
                default:
                    return sText;
            }
        }
    };
});