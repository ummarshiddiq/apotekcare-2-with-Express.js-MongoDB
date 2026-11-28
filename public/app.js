const $ = s => document.querySelector(s);
const modal = new bootstrap.Modal($("#medicineModal"));
let medicines = [];
const money = n => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n||0);
const date = d => d ? new Date(d).toLocaleDateString("id-ID") : "-";
function alertMsg(message,type="success"){ $("#alertArea").innerHTML=`<div class="alert alert-${type} alert-dismissible">${message}<button class="btn-close" data-bs-dismiss="alert"></button></div>`; }
async function api(url,options={}) {
  const r=await fetch(url,{headers:{"Content-Type":"application/json"},...options});
  const data=await r.json().catch(()=>({}));
  if(!r.ok) throw new Error(data.message||"Permintaan gagal.");
  return data;
}
async function loadAll(){
  try{
    const [dash, meds]=await Promise.all([api("/api/dashboard"),api("/api/medicines")]);
    medicines=meds;
    $("#totalTypes").textContent=dash.totalTypes;
    $("#totalStock").textContent=dash.totalStock;
    $("#lowCount").textContent=dash.lowStock.length;
    $("#medicineRows").innerHTML=meds.length?meds.map(m=>`<tr>
      <td><strong>${esc(m.name)}</strong><div class="text-secondary small">${esc(m.unit)}</div></td><td>${esc(m.category)}</td>
      <td><span class="${m.stock<=m.minStock?"pill-low":"pill-ok"}">${m.stock}</span></td><td>${m.minStock}</td><td>${date(m.expiryDate)}</td>
      <td class="text-nowrap"><button class="btn btn-sm btn-outline-primary" onclick="editMedicine('${m._id}')">Edit</button> <button class="btn btn-sm btn-outline-danger" onclick="deleteMedicine('${m._id}')">Hapus</button></td></tr>`).join(""):`<tr><td colspan="6" class="text-center text-secondary">Belum ada data obat.</td></tr>`;
    $("#purchaseMedicine").innerHTML='<option value="">Pilih obat</option>'+meds.map(m=>`<option value="${m._id}">${esc(m.name)} (stok: ${m.stock})</option>`).join("");
    $("#lowList").innerHTML=dash.lowStock.length?dash.lowStock.map(m=>`<div class="d-flex justify-content-between border-bottom py-2"><span>${esc(m.name)}</span><strong class="text-danger">${m.stock} / min ${m.minStock}</strong></div>`).join(""):'<div class="empty">Tidak ada stok menipis.</div>';
    $("#expiryList").innerHTML=dash.expiring.length?dash.expiring.map(m=>`<div class="border-bottom py-2">${esc(m.name)} <span class="text-secondary">— ${date(m.expiryDate)}</span></div>`).join(""):'<div class="empty">Tidak ada data mendekati kedaluwarsa.</div>';
    $("#purchaseRows").innerHTML=dash.purchases.length?dash.purchases.map(p=>`<tr><td>${date(p.createdAt)}</td><td>${esc(p.medicine?.name||"Obat dihapus")}</td><td>${p.quantity}</td><td>${money(p.unitPrice)}</td></tr>`).join(""):'<tr><td colspan="4" class="text-secondary text-center">Belum ada pembelian.</td></tr>';
  }catch(e){alertMsg(esc(e.message),"danger");}
}
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function openMedicine(){ $("#medicineForm").reset(); $("#medicineForm [name=id]").value=""; $("#modalTitle").textContent="Tambah obat"; modal.show(); }
function editMedicine(id){
  const m=medicines.find(x=>x._id===id); if(!m)return;
  const f=$("#medicineForm"); f.reset(); f.elements.id.value=m._id;
  ["name","category","unit","stock","minStock","purchasePrice","sellingPrice","supplier"].forEach(k=>f.elements[k].value=m[k]??"");
  f.elements.expiryDate.value=m.expiryDate?new Date(m.expiryDate).toISOString().slice(0,10):"";
  $("#modalTitle").textContent="Edit data obat"; modal.show();
}
async function deleteMedicine(id){
  const m=medicines.find(x=>x._id===id); if(!m||!confirm(`Hapus data ${m.name}?`))return;
  try{await api(`/api/medicines/${id}`,{method:"DELETE"});alertMsg("Data obat berhasil dihapus.");loadAll();}
  catch(e){alertMsg(esc(e.message),"danger");}
}
$("#medicineForm").addEventListener("submit",async e=>{
  e.preventDefault();const f=e.currentTarget, data=Object.fromEntries(new FormData(f).entries());const id=data.id;delete data.id;
  try{await api(id?`/api/medicines/${id}`:"/api/medicines",{method:id?"PUT":"POST",body:JSON.stringify(data)});modal.hide();alertMsg("Data obat berhasil disimpan.");loadAll();}
  catch(err){alertMsg(esc(err.message),"danger");}
});
$("#purchaseForm").addEventListener("submit",async e=>{
  e.preventDefault();const data=Object.fromEntries(new FormData(e.currentTarget).entries());
  try{await api("/api/purchases",{method:"POST",body:JSON.stringify(data)});e.currentTarget.reset();alertMsg("Pembelian berhasil dicatat. Stok sudah ditambahkan.");loadAll();}
  catch(err){alertMsg(esc(err.message),"danger");}
});
loadAll();