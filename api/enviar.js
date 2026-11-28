const nodemailer = require("nodemailer");

const CONTAS = [
  {
    user: "rei88156@gmail.com",
    pass: "dkhrscvnlcikqigp"
  },
  {
    user: "fekachsi928@gmail.com",
    pass: "xhefthsfeyvoeqxf"
  },
  {
    user: "fekaf4039@gmail.com",
    pass: "kqvakktxiiowbxma"
  }
];

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ erro: "Método não permitido." });
  }

  const { numero, destino, assunto, texto, contaIndex } = req.body || {};

  if (!numero || !destino || !assunto || !texto) {
    return res.status(400).json({ erro: "Preencha número, destino, assunto e texto." });
  }

  // Substitui {numero} caso você use essa tag no assunto ou no texto
  const assuntoFinal = assunto.replace(/\{numero\}/gi, numero);
  const textoFinal = texto.replace(/\{numero\}/gi, numero);

  // Seleciona uma conta específica ou todas (modo multi-envio)
  const listaEnvio =
    contaIndex === "todas"
      ? CONTAS
      : [CONTAS[Number(contaIndex) || 0]];

  const resultados = [];

  for (const conta of listaEnvio) {
    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: conta.user,
          pass: conta.pass
        }
      });

      await transporter.sendMail({
        from: conta.user,
        to: destino,
        subject: assuntoFinal,
        text: textoFinal
      });

      resultados.push({ conta: conta.user, status: "Enviado" });
    } catch (err) {
      resultados.push({
        conta: conta.user,
        status: "Falha",
        detalhe: err.message
      });
    }
  }

  return res.status(200).json({ ok: true, resultados });
};
