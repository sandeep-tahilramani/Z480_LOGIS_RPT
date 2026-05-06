sap.ui.define([
	"sap/ui/core/UIComponent",
	"sap/ui/Device",
	"com/chobani/Z480_STO_PO_RPT/model/models"
], function (UIComponent, Device, models) {
	"use strict";

	return UIComponent.extend("com.chobani.Z480_STO_PO_RPT.Component", {

		metadata: {
			manifest: "json"
		},

		/**
		 * The component is initialized by UI5 automatically during the startup of the app and calls the init method once.
		 * @public
		 * @override
		 */
		init: function () {
			// call the base component's init function
			UIComponent.prototype.init.apply(this, arguments);

			// enable routing
			this.getRouter().initialize();

			// set the device model
			this.setModel(models.createDeviceModel(), "device");
			
			/*if (!this.BusyDialogGlobal) {
				this.BusyDialogGlobal = new sap.m.BusyDialog("GlobalBusyDialog", {
					title: "Please wait. . . "
				}); 
			} */
			if (!this.BusyDialogGlobal) {
				this.BusyDialogGlobal = new sap.m.BusyDialog( {
					title: "Please wait. . . "
				}); 
			} 
			
		},
		showBusyDialog: function () {
			this.BusyDialogGlobal.open();
		},

		hideBusyDialog: function () {
			this.BusyDialogGlobal.close();
			
		},
		onExit: function() {
			this.BusyDialogGlobal.destroy();
		}	

	});
});