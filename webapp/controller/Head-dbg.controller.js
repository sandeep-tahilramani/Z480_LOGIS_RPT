sap.ui.define([
	"sap/ui/core/mvc/Controller"
], function (Controller) {
	"use strict";

	return Controller.extend("com.chobani.Z480_STO_PO_RPT.controller.Head", {
		onInit: function () {

		},
	
		onRadioSelected: function (evt) {
			var oRouter = this.getOwnerComponent().getRouter();
			var rbg = this.byId("rbg");
			var selectedKey = rbg.getSelectedButton().getId();
			var selectedId = selectedKey[selectedKey.length - 1];
			this.getOwnerComponent().showBusyDialog();
			if (selectedId == "1") {
				oRouter.navTo("TargetPODetail", "PODetail");
			} else if (selectedId == "2") {
				oRouter.navTo("TargetSTODetail", "STODetail");
			} else if (selectedId == "3") {
				oRouter.navTo("TargetPOHeader", "POHeader");
			} else {
				oRouter.navTo("TargetPODetail", "PODetail");
			}
		}
	});
});