/* =========================================
   INVOICE COUNTER – SUPABASE (FINAL)
========================================= */

/* -------- GET CURRENT INVOICE -------- */
async function getNextInvoice() {
  const { data, error } = await supabase
    .from("invoice_counter")
    .select("current_no")
    .eq("id", 1)
    .single();

  if (error) {
    console.error("Fetch invoice error:", error);
    return 1000; // fallback
  }

  return data.current_no;
}

/* -------- INCREMENT INVOICE -------- */
async function updateInvoiceCounter() {
  const current = await getNextInvoice();

  const { error } = await supabase
    .from("invoice_counter")
    .update({ current_no: current + 1 })
    .eq("id", 1);

  if (error) {
    console.error("Update invoice error:", error);
  }
}

/* -------- RESET GST INVOICE (DASHBOARD) -------- */
async function resetInvoiceCompletely(value) {
  const { error } = await supabase
    .from("invoice_counter")
    .update({ current_no: value })
    .eq("id", 1);

  if (error) {
    alert("Failed to reset invoice number");
    console.error(error);
    return;
  }

  alert("GST invoice reset successfully.\nNew invoice will start from " + value);
}

/* -------- GLOBAL EXPOSURE -------- */
window.getNextInvoice = getNextInvoice;
window.updateInvoiceCounter = updateInvoiceCounter;
window.resetInvoiceCompletely = resetInvoiceCompletely;
