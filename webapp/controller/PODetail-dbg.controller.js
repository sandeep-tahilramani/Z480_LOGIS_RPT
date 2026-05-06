sap.ui.define([
	"sap/ui/core/mvc/Controller"
], function (Controller) {
	"use strict";

	return Controller.extend("com.chobani.Z480_STO_PO_RPT.controller.PODetail", {
		onInit: function () {
			var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
			oRouter.getRoute("TargetPODetail").attachMatched(this._onRouteFound, this);
		},
		_onRouteFound: function (oEvt) {
			this.getOwnerComponent().hideBusyDialog();
			var oArgument = oEvt.getParameter("arguments"); 
		},
		onNavBack: function (oEvt) {
			var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
			oRouter.navTo("TargetHead");
		},
		onSearch: function(evt) {
			var oSmartFilter = this.byId("smartFilterBar");
			var docDate = oSmartFilter.getControlByKey("PlanDlvDt").getValue();
			var poVal = oSmartFilter.getControlByKey("PO").getTokens().length;
			var delNo = oSmartFilter.getControlByKey("Delivery").getTokens().length;
			if (!docDate && poVal === 0 && delNo === 0) {
				var oJSONData = this.getDateRange();
				oSmartFilter.setFilterData(oJSONData);
			} else if(poVal > 0 || delNo > 0) {
				 oSmartFilter.getControlByKey("PlanDlvDt").setValue("");
	     	}
		},
		
		onBeforeRebindTable: function (oEvent) {
			var mBindingParams = oEvent.getParameter("bindingParams");
			var oSmtFilter = this.getView().byId("smartFilterBar");
			var oSelect = oSmtFilter.getControlByKey("withoutInbDelivery");
			var sVariant = oSelect.getSelected();
			var newFilter = new sap.ui.model.Filter("NoInDel", sap.ui.model.FilterOperator.EQ, sVariant);
			mBindingParams.filters.push(newFilter);

		},
		
		
	    getDateRange: function() {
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
				PlanDlvDt: {
					low: endDate,
					high: stDate
				}
			};
			return oJSONData;
	    },
		
		onInitSmartFilter: function (oEvent) {
			var oSmartFilter = this.byId("smartFilterBar");
			var oJSONData = this.getDateRange();
			oSmartFilter.setFilterData(oJSONData);
		}

	});
});