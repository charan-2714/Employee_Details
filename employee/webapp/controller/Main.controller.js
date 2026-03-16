sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.capgemini.employee.controller.Main", {
        onInit() {
        },
        onSearch: function(oEvent){
            //var sQuery = oEvent.getParameter("newValue");
            var sQuery = oEvent.getSource().getValue();
            //console.log(sQuery);
            var oTable = this.byId("empTable");

            var oBinding = oTable.getBinding("items");
            if(!oBinding){
                console.log("Binding not found");
                return;
            }

            var aFilters = [];
            if(sQuery){
                aFilters.push(new sap.ui.model.Filter(
                    {path: "Firstname", operator: sap.ui.model.FilterOperator.Contains, value1: sQuery }));
                //oBinding.filter(aFilters);
            }
                oBinding.filter(aFilters);
        },


        onItemPress: function(oEvent){
            var oItem = oEvent.getParameter("listItem");
            var sEmpId = oItem.getBindingContext().getProperty("Empid");
            this.getOwnerComponent().getRouter().navTo("Detail",
                 { Empid : sEmpId
                 });
        },



        onOpenCreateDialog: function () {
            this.byId("createDialog").open();
        },
 
        onCloseDialog: function () {
            this.byId("createDialog").close();
        },
 
        onCreateEmployee: function () {
            var oModel = this.getView().getModel();
            var oDate = this.byId("birthDateInput").getDateValue();
            var sBirthdate = null;
            if (oDate) {
                sBirthdate = "/Date(" + oDate.getTime() + ")/";
            }
 
            var oData = {
                Empid: this.byId("empIdInput").getValue(),
                Firstname: this.byId("firstNameInput").getValue(),
                Lastname: this.byId("lastNameInput").getValue(),
                Title: this.byId("titleInput").getValue(),
                City: this.byId("cityInput").getValue(),
                Birthdate: sBirthdate,
                Address: this.byId("addressInput").getValue(),
                Notes: this.byId("notesInput").getValue()
            };

            oModel.create("/EmpDtlSet", oData, {
                success: function () {
                    sap.m.MessageToast.show("Employee Created");
                    this.byId("empTable").getBinding("items").refresh();
                    this.byId("createDialog").close();
                }.bind(this),
                error: function () {
                    sap.m.MessageToast.show("Error creating employee");
                }
            });
        },



        onOpenEditDialog: function () {
            var oTable = this.byId("empTable");
            var oSelected = oTable.getSelectedItem();
            if (!oSelected) {
                sap.m.MessageToast.show("Please select an employee");
                return;
            }
 
            var oData = oSelected.getBindingContext().getObject();
            this.byId("editEmpIdInput").setValue(oData.Empid);
            this.byId("editFirstNameInput").setValue(oData.Firstname);
            this.byId("editLastNameInput").setValue(oData.Lastname);
            this.byId("editTitleInput").setValue(oData.Title);
            this.byId("editCityInput").setValue(oData.City);
            this.byId("editDialog").open();
        },



        onUpdateEmployee: function () {
            var oModel = this.getView().getModel();
            var sEmpId = this.byId("editEmpIdInput").getValue();
            var oData = {
                Empid: sEmpId,
                Firstname: this.byId("editFirstNameInput").getValue(),
                Lastname: this.byId("editLastNameInput").getValue(),
                Title: this.byId("editTitleInput").getValue(),
                City: this.byId("editCityInput").getValue()
            };
            oModel.update("/EmpDtlSet('" + sEmpId + "')", oData, {
                success: function () {
                    sap.m.MessageToast.show("Employee Updated");
                    this.byId("empTable").getBinding("items").refresh();
                    this.byId("editDialog").close();
                }.bind(this),
                error: function () {
                    sap.m.MessageToast.show("Error updating employee");
                } 
            }); 
        },


        onDelete: function () {
 
            var oTable = this.byId("empTable");
            var oSelected = oTable.getSelectedItem();
 
            if (!oSelected) {
                sap.m.MessageToast.show("Please select an employee");
                return;
            }
 
            var sEmpId = oSelected.getBindingContext().getProperty("Empid");
 
            var oModel = this.getView().getModel();
 
            oModel.remove("/EmpDtlSet('" + sEmpId + "')", {
                success: function () {
                    sap.m.MessageToast.show("Employee Deleted");
                }
            });
        },


        onRefresh: function(){
            var oTable = this.byId("empTable");
            var oBinding = oTable.getBinding("items");
 
            // Clear search field
            this.byId("srchfld").setValue("");
 
            // Remove filters
             oBinding.filter([]);
 
             // Refresh data from backend
            oBinding.refresh();
        }
    });
});