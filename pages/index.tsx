import Layout from "../components/Layout";

export default function Home() {
  return (
    <Layout>
      <section className="text-center py-20 bg-gray-100">
        <h1 className="text-4xl font-bold text-red-600">Bem-vindo à Social Castro</h1>
        <p className="text-lg text-gray-600 mt-4">Especialistas em folha de pagamento e eSocial</p>
      </section>
    </Layout>
  );
}