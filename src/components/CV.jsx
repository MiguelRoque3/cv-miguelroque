import cv from "../assets/docs/CV Miguel Roque.pdf"

export default function CV() {
  return(
    <div className="bg-gray-800 p-6 rounded-xl shadow-md text-center flex flex-wrap justify-center items-center">
      <h3 className="text-cyan-400 font-bold text-center mb-4 text-xl">Documento CV</h3>
      <embed class="cv-doc" src={cv} type="application/pdf" width="100%" height="500px"></embed>
    </div>
  )
}