sap.ui.define([
	"sap/ui/core/mvc/Controller"
], function (Controller) {
	"use strict";

	return Controller.extend("com.chobani.Z480_STO_PO_RPT.controller.STOHeader", {
		onInit: function () {

			var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
			oRouter.getRoute("TargetSTOHeader").attachMatched(this._onRouteFound, this);
		},

		_onRouteFound: function (oEvt) {
			this.getOwnerComponent().hideBusyDialog();
			var oArgument = oEvt.getParameter("arguments");
		},
		onNavBack: function (oEvt) {
			var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
			oRouter.navTo("TargetHead");
		},
		onBeforeRebindTable: function () {

		},
		onInitSmartFilter: function (oEvent) {
			var oSmartFilter = this.byId("smartFilterBar");
			var stDate = new Date();
			var days = 14;
            var msToAdd = days * 24 * 60 * 60 * 1000; 
            var endDate = new Date(stDate - msToAdd);
			var dateFormat = sap.ui.core.format.DateFormat.getDateInstance({
				pattern: "MMM d, y"
			});
			stDate = dateFormat.format(stDate);
			endDate = dateFormat.format(endDate);
			var oJSONData = {
				DocumentDt: { 
					low  : endDate, 
					high : stDate
				}
			};
			oSmartFilter.setFilterData(oJSONData);
		}

	});
});