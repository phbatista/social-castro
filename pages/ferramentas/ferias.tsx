import { useState } from "react";
import Layout from "../../components/Layout";

const Ferias = () => {
  const [salario, setSalario] = useState("");
  const [proventos, setProventos] = useState("");
  const [pensao, setPensao] = useState("");
  const [dependentes, setDependentes] = useState("0");
  const [abono, setAbono] = useState("Não");
  const [adiantamento, setAdiantamento] = useState("Não");
  const [diasFerias, setDiasFerias] = useState("");
  const [resultado, setResultado] = useState("");

  const calcularFerias = () => {
    const salarioBruto = parseFloat(salario) || 0;
    const outrosProventos = parseFloat(proventos) || 0;
    const pensaoAlimenticia = parseFloat(pensao) || 0;
    const numDependentes = parseInt(dependentes) || 0;
    const dias = parseInt(diasFerias) || 30;

    if (salarioBruto <= 0 || dias <= 0) {
      setResultado("Preencha os campos corretamente.");
      return;
    }

    // Cálculo do valor bruto das férias
    const umTercoFerias = (salarioBruto + outrosProventos) / 3;
    let totalBruto = salarioBruto + umTercoFerias + outrosProventos;

    // Se houver abono pecuniário (1/3 das férias vendidas)
    if (abono === "Sim") {
      totalBruto += (salarioBruto / 3);
    }

    // Cálculo do INSS (exemplo de alíquota fixa, pode ser ajustado para faixas salariais reais)
    const inss = totalBruto * 0.11; // 11% de INSS (ajustar conforme necessário)
    
    // Cálculo do IRRF considerando dependentes (valor fictício, pode ser ajustado)
    let irrf = totalBruto * 0.075; // Exemplo de 7.5% de IRRF
    if (numDependentes > 0) {
      irrf -= numDependentes * 189.59; // Redução por dependente (ajustável)
    }
    if (irrf < 0) irrf = 0;

    // Descontos finais
    const descontos = inss + irrf + pensaoAlimenticia;
    let totalLiquido = totalBruto - descontos;

    // Se houver adiantamento do 13º salário, somamos metade do salário bruto
    if (adiantamento === "Sim") {
      totalLiquido += salarioBruto / 2;
    }

    setResultado(`O valor líquido das férias é R$ ${totalLiquido.toFixed(2)}`);
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto py-10 bg-white p-8 shadow-lg rounded-lg">
        <h2 className="text-3xl font-bold text-center mb-6 text-red-600">Cálculo de Férias</h2>

        <div className="grid grid-cols-2 gap-4">
          {/* Salário Bruto */}
          <div>
            <label className="block font-medium">Salário Bruto</label>
            <input
              type="text"
              value={salario}
              onChange={(e) => setSalario(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              placeholder="R$ 0,00"
            />
          </div>

          {/* Valor Médio de Outros Proventos */}
          <div>
            <label className="block font-medium">Valor médio de horas extras</label>
            <input
              type="text"
              value={proventos}
              onChange={(e) => setProventos(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              placeholder="R$ 0,00"
            />
          </div>

          {/* Número de Dependentes */}
          <div>
            <label className="block font-medium">Número de Dependentes</label>
            <input
              type="number"
              value={dependentes}
              onChange={(e) => setDependentes(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
            />
          </div>

          {/* Pensão Alimentícia */}
          <div>
            <label className="block font-medium">Pensão Alimentícia</label>
            <input
              type="text"
              value={pensao}
              onChange={(e) => setPensao(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              placeholder="R$ 0,00"
            />
          </div>

          {/* Abono Pecuniário */}
          <div>
            <label className="block font-medium">Abono pecuniário?</label>
            <select
              value={abono}
              onChange={(e) => setAbono(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
            >
              <option>Não</option>
              <option>Sim</option>
            </select>
          </div>

          {/* Adiantamento do 13º Salário */}
          <div>
            <label className="block font-medium">Adiantamento do 13º salário?</label>
            <select
              value={adiantamento}
              onChange={(e) => setAdiantamento(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
            >
              <option>Não</option>
              <option>Sim</option>
            </select>
          </div>

          {/* Dias de Férias */}
          <div>
            <label className="block font-medium">Dias de Férias</label>
            <input
              type="number"
              value={diasFerias}
              onChange={(e) => setDiasFerias(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
              placeholder="30"
            />
          </div>
        </div>

        {/* Botão Calcular */}
        <button
          onClick={calcularFerias}
          className="w-full bg-red-600 text-white p-3 rounded mt-6 hover:bg-red-700"
        >
          Calcular
        </button>

        {/* Resultado */}
        {resultado && (
          <div className="mt-4 p-4 bg-gray-100 text-center rounded text-lg font-semibold">
            {resultado}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Ferias;