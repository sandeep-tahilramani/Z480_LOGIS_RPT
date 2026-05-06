/* global QUnit*/

sap.ui.define([
	"sap/ui/test/Opa5",
	"com/chobani/Z480_STO_PO_RPT/test/integration/pages/Common",
	"sap/ui/test/opaQunit",
	"com/chobani/Z480_STO_PO_RPT/test/integration/pages/Head",
	"com/chobani/Z480_STO_PO_RPT/test/integration/navigationJourney"
], function (Opa5, Common) {
	"use strict";
	Opa5.extendConfig({
		arrangements: new Common(),
		viewNamespace: "com.chobani.Z480_STO_PO_RPT.view.",
		autoWait: true
	});
});