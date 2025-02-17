import Layout from "../components/Layout";
import Link from "next/link";

const Ferramentas = () => {
  return (
    <Layout>
      <section className="py-20 bg-gray-100 text-center">
        <h2 className="text-4xl font-bold text-red-600 mb-10">Ferramentas</h2>
        
        {/* Primeira fileira */}
        <div className="flex justify-center gap-8 mb-10">
          <Link href="/ferramentas/salario-liquido">
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl w-60 cursor-pointer">
              <img src="/icons/salario.png" alt="Ícone Salário" className="mx-auto mb-4 h-24 w-24" />
              <h3 className="text-xl font-semibold">Salário Líquido</h3>
            </div>
          </Link>
          <Link href="/ferramentas/decimo-terceiro">
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl w-60 cursor-pointer">
              <img src="/icons/decimo-terceiro.png" alt="Ícone Décimo Terceiro" className="mx-auto mb-4 h-24 w-24" />
              <h3 className="text-xl font-semibold">Décimo Terceiro</h3>
            </div>
          </Link>
          <Link href="/ferramentas/ferias">
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl w-60 cursor-pointer">
              <img src="/icons/ferias.png" alt="Ícone Férias" className="mx-auto mb-4 h-24 w-24" />
              <h3 className="text-xl font-semibold">Férias</h3>
            </div>
          </Link>
          <Link href="/ferramentas/hora-extra">
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl w-60 cursor-pointer">
              <img src="/icons/hora-extra.png" alt="Ícone Hora Extra" className="mx-auto mb-4 h-24 w-24" />
              <h3 className="text-xl font-semibold">Hora Extra</h3>
            </div>
          </Link>
        </div>

        {/* Segunda fileira */}
        <div className="flex justify-center gap-8">
          <Link href="/ferramentas/aposentadoria">
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl w-60 cursor-pointer">
              <img src="/icons/aposentadoria.png" alt="Ícone Aposentadoria" className="mx-auto mb-4 h-24 w-24" />
              <h3 className="text-xl font-semibold">Aposentadoria</h3>
            </div>
          </Link>
          <Link href="/ferramentas/juros-compostos">
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl w-60 cursor-pointer">
              <img src="/icons/juros.png" alt="Ícone Juros Compostos" className="mx-auto mb-4 h-24 w-24" />
              <h3 className="text-xl font-semibold">Juros Compostos</h3>
            </div>
          </Link>
          <Link href="/ferramentas/imposto-de-renda">
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl w-60 cursor-pointer">
              <img src="/icons/imposto.png" alt="Ícone Imposto de Renda" className="mx-auto mb-4 h-24 w-24" />
              <h3 className="text-xl font-semibold">Imposto de Renda</h3>
            </div>
          </Link>
          <Link href="/ferramentas/inss">
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl w-60 cursor-pointer">
              <img src="/icons/inss.png" alt="Ícone INSS" className="mx-auto mb-4 h-24 w-24" />
              <h3 className="text-xl font-semibold">INSS</h3>
            </div>
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Ferramentas;