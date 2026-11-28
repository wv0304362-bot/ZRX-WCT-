const nodemailer = require("nodemailer");

const DESTINO_FIXO = "support@support.whatsapp.com";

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

const TEMPLATES = [
  {
    assunto: "URGENT CYBER ABUSE REPORT - {numero}",
    texto: `⚖️ 𝐔𝐑𝐆𝐄𝐍𝐓 𝐂𝐘𝐁𝐄𝐑 𝐀𝐁𝐔𝐒𝐄 𝐑𝐄𝐏𝐎𝐑𝐓 ⚠️
━━━━━━━━━━━━━━━━━━

📌 𝐑𝐄𝐏𝐎𝐑𝐓𝐄𝐃 𝐍𝐔𝐌𝐁𝐄𝐑: {numero}

I request an urgent investigation into suspected SPAM, automated BOT abuse, TRAVA-ZAP attacks, malicious message flooding and unauthorized modified WhatsApp applications.

⚖️ 𝐋𝐄𝐆𝐀𝐋 𝐁𝐀𝐒𝐈𝐒:
• Brazilian Penal Code, Art. 154-A.
• Brazilian Penal Code, Art. 266.
• Law 12,737/2012.
• Law 14,155/2021.
• Law 12,965/2014 (Internet Civil Framework).
• Law 13,709/2018 (LGPD).
• Applicable international cybersecurity regulations.

🚨 I request technical analysis, preservation of relevant evidence and appropriate account restrictions if violations are confirmed.

🔒 Protect users, prevent abuse and maintain platform security.

━━━━━━━━━━━━━━━━━━
⚔️ 𝐑𝐄𝐏𝐎𝐑𝐓𝐄𝐃 𝐁𝐘: 𝐋𝐎𝐓𝐔𝐗
DIGITAL SECURITY • ANTI-SPAM • CYBER ABUSE`
  },
  {
    assunto: "INTERNATIONAL THIRD-PARTY SECURITY REPORT - {numero}",
    texto: `⚖️ 𝐈𝐍𝐓𝐄𝐑𝐍𝐀𝐓𝐈𝐎𝐍𝐀𝐋 𝐓𝐇𝐈𝐑𝐃-𝐏𝐀𝐑𝐓𝐘 𝐒𝐄𝐂𝐔𝐑𝐈𝐓𝐘 𝐑𝐄𝐏𝐎𝐑𝐓
━━━━━━━━━━━━━━━━━━━━━━━━━━

TO: META / WHATSAPP GLOBAL TRUST & SAFETY
PRIORITY: SECURITY INVESTIGATION REQUEST

📌 REPORTED ACCOUNT:
{numero}

Dear Meta Security Investigation Team,

I am submitting this third-party report requesting an independent review of the WhatsApp account identified above.

The reported activities may involve:

• Automated spam distribution.
• Malicious message flooding (TRAVA-ZAP).
• Unauthorized messaging bots.
• Potentially harmful modified WhatsApp clients.
• Repeated abusive messaging and possible exploitation of platform vulnerabilities.

🔎 REQUEST FOR TECHNICAL INVESTIGATION

I respectfully request that Meta's specialized security team:

1. Examine available account activity and abuse indicators.
2. Analyze potential automated messaging patterns.
3. Review reports of malicious message flooding.
4. Check for violations involving unauthorized automation.
5. Escalate the case for human Trust & Safety review.
6. Preserve relevant evidence according to applicable policies and laws.
7. Apply permanent account suspension if serious violations are verified.

⚖️ COMPLIANCE FRAMEWORK

Please assess the reported conduct under applicable WhatsApp policies, Meta's Terms of Service, Brazil's Law 12,965/2014, Law 13,709/2018 and relevant criminal legislation where applicable.

🌐 INTERNATIONAL REVIEW REQUEST

This report is submitted by a third party and requests an independent assessment by Meta's global security operations, rather than an automatic decision based solely on the number of complaints.

🚨 The purpose of this report is to protect users against malicious digital activity and preserve the integrity of WhatsApp services.

Please provide a case reference if available.

━━━━━━━━━━━━━━━━━━━━━━━━━━

⚔️ 𝐑𝐄𝐏𝐎𝐑𝐓𝐄𝐃 𝐁𝐘: LOTUX

DIGITAL SECURITY • CYBER ABUSE PREVENTION

━━━━━━━━━━━━━━━━━━━━━━━━━━

END OF REPORT`
  },
  {
    assunto: "CHILD SAFETY & MINOR PROTECTION REPORT - {numero}",
    texto: `🚨 𝐂𝐇𝐈𝐋𝐃 𝐒𝐀𝐅𝐄𝐓𝐘 & 𝐌𝐈𝐍𝐎𝐑 𝐏𝐑𝐎𝐓𝐄𝐂𝐓𝐈𝐎𝐍 𝐑𝐄𝐏𝐎𝐑𝐓
━━━━━━━━━━━━━━━━━━━━━━

TO: META GLOBAL CHILD SAFETY TEAM / WHATSAPP TRUST & SAFETY

📌 REPORTED PHONE NUMBER:
{numero}

⚠️ URGENT MINOR SAFETY CONCERN

I am requesting a specialized investigation into potential activities involving minors and possible violations of WhatsApp's Child Safety policies.

The investigation should assess any credible evidence of:

• Child exploitation or grooming.
• Sexual harassment or inappropriate contact with minors.
• Threats, coercion or intimidation involving children.
• Distribution or solicitation of child sexual abuse material (CSAM).
• Attempts to expose minors to harmful or abusive interactions.

⚖️ LEGAL FRAMEWORK

• Brazilian Law 8,069/1990 — Child and Adolescent Statute (ECA).
• Brazilian Law 13,431/2017 — Protection of child and adolescent victims or witnesses of violence.
• Brazilian Law 13,709/2018 — LGPD.
• Brazilian Penal Code, Articles 217-A and 218-C, where applicable.
• Applicable international child protection and online safety legislation.

🚨 REQUESTED ACTION

Please forward this report to the specialized Child Safety investigation team, preserve relevant evidence according to applicable policies and investigate the reported account.

If violations are substantiated, I request immediate protective measures, including account suspension and appropriate escalation to competent authorities.

🔒 Protecting children must remain a priority.

━━━━━━━━━━━━━━━━━━━━━━

⚔️ REPORTED BY: LOTUX

CHILD SAFETY • DIGITAL PROTECTION • ONLINE SECURITY

━━━━━━━━━━━━━━━━━━━━━━

END OF REPORT`
  },
  {
    assunto: "FORMAL HARASSMENT & THREATS REPORT - {numero}",
    texto: `⚖️ 𝐅𝐎𝐑𝐌𝐀𝐋 𝐇𝐀𝐑𝐀𝐒𝐒𝐌𝐄𝐍𝐓 & 𝐓𝐇𝐑𝐄𝐀𝐓𝐒 𝐑𝐄𝐏𝐎𝐑𝐓
━━━━━━━━━━━━━━━━━━━━━━━━━━

TO: META GLOBAL TRUST & SAFETY / WHATSAPP SECURITY TEAM

📌 REPORTED ACCOUNT:
{numero}

🚨 NATURE OF THE COMPLAINT

I am requesting an independent investigation into possible harassment, intimidation, threats and abusive behavior associated with this account.

The investigation should examine any available evidence of:

• Repeated harassment and unwanted contact.
• Threatening or intimidating messages.
• Cyberbullying and psychological intimidation.
• Stalking and persistent unwanted communication.
• Coercion, blackmail or abusive behavior.
• Threats against personal safety and well-being.

⚖️ BRAZILIAN LEGAL FRAMEWORK

• Penal Code, Article 147 — Criminal threats.
• Penal Code, Article 147-A — Stalking.
• Penal Code, Article 146 — Unlawful coercion.
• Penal Code, Article 147-B — Psychological violence against women, when applicable.
• Law 14,132/2021 — Stalking legislation.
• Law 12,965/2014 — Internet Civil Framework.

🌐 REQUEST FOR META ACTION

I respectfully request:

1. Referral to the specialized Trust & Safety team.
2. Examination of available evidence and reported conversations.
3. Human review of the reported account.
4. Preservation of relevant evidence where legally appropriate.
5. Appropriate protective restrictions.
6. Permanent account suspension if serious violations are verified.

🔒 FINAL STATEMENT

Harassment, intimidation and threats must be taken seriously. I request a fair, independent and evidence-based investigation to protect WhatsApp users.

━━━━━━━━━━━━━━━━━━━━━━━━━━

⚔️ 𝐑𝐄𝐏𝐎𝐑𝐓𝐄𝐃 𝐁𝐘: LOTUX

DIGITAL SAFETY • ANTI-HARASSMENT • USER PROTECTION

━━━━━━━━━━━━━━━━━━━━━━━━━━

END OF REPORT`
  },
  {
    assunto: "URGENT REPORT — HARASSMENT, THREATS, INTIMIDATION & ONLINE ABUSE | {numero}",
    texto: `🚨 URGENT REPORT — HARASSMENT, THREATS, INTIMIDATION & ONLINE ABUSE | WHATSAPP

🚨⚖️ 𝗢𝗙𝗙𝗜𝗖𝗜𝗔𝗟 𝗦𝗔𝗙𝗘𝗧𝗬 & 𝗣𝗢𝗟𝗜𝗖𝗬 𝗩𝗜𝗢𝗟𝗔𝗧𝗜𝗢𝗡 𝗥𝗘𝗣𝗢𝗥𝗧 ⚖️🚨

━━━━━━━━━━━━━━━━━━━━━━
🔴 𝗣𝗥𝗜𝗢𝗥𝗜𝗧𝗬: REQUEST FOR IMMEDIATE REVIEW
━━━━━━━━━━━━━━━━━━━━━━

TO: WhatsApp Trust & Safety Team
SUBJECT: Formal Complaint Regarding Harassment, Abusive Communication and Sexually Inappropriate Messages.

Dear WhatsApp Trust & Safety Team,

I am submitting this formal complaint to request a thorough investigation into the WhatsApp account identified below.

📌 REPORTED ACCOUNT INFORMATION

- Phone Number: {numero}
- Platform: WhatsApp Messenger
- Evidence: Attached screenshots of the conversation.
- Report Category: Harassment, Abusive Language and Sexually Inappropriate Communication.

━━━━━━━━━━━━━━━━━━━━━━
🚨 𝗜𝗗𝗘𝗡𝗧𝗜𝗙𝗜𝗘𝗗 𝗣𝗢𝗧𝗘𝗡𝗧𝗜𝗔𝗟 𝗩𝗜𝗢𝗟𝗔𝗧𝗜𝗢𝗡𝗦
━━━━━━━━━━━━━━━━━━━━━━

After reviewing the attached conversation, I identified several concerning behaviors that deserve further investigation:

1. ⚠️ HARASSMENT AND OFFENSIVE COMMUNICATION

The conversation contains insulting, disrespectful and aggressive expressions directed at another participant, including language intended to provoke and humiliate.

2. 🔞 SEXUALLY INAPPROPRIATE COMMUNICATION

The reported conversation contains an unsolicited sexually explicit statement referring to the display of intimate body parts.

This content should be examined under WhatsApp's policies concerning sexual content, unwanted sexual communication and user safety.

3. 🚫 INTIMIDATING AND PROVOCATIVE BEHAVIOR

The exchange includes provocative personal remarks and inappropriate questions, contributing to a hostile communication environment.

4. 🛡️ USER SAFETY AND PLATFORM INTEGRITY

The reported behavior raises concerns about the safe use of the platform and the potential impact of inappropriate communications on other users.

━━━━━━━━━━━━━━━━━━━━━━
🔍 𝗥𝗘𝗤𝗨𝗘𝗦𝗧 𝗙𝗢𝗥 𝗙𝗨𝗟𝗟 𝗥𝗘𝗩𝗜𝗘𝗪
━━━━━━━━━━━━━━━━━━━━━━

I respectfully request that the WhatsApp Trust & Safety Department:

🔴 Review the complete submitted evidence.

🔴 Examine the reported messages and associated media.

🔴 Evaluate the account's conduct against the applicable WhatsApp Terms of Service and policies.

🔴 Determine whether the reported behavior constitutes a violation requiring enforcement.

🔴 Escalate this complaint to the appropriate safety review team if necessary.

━━━━━━━━━━━━━━━━━━━━━━
⚖️ 𝗙𝗜𝗡𝗔𝗟 𝗘𝗡𝗙𝗢𝗥𝗖𝗘𝗠𝗘𝗡𝗧 𝗥𝗘𝗤𝗨𝗘𝗦𝗧
━━━━━━━━━━━━━━━━━━━━━━

Given the nature of the reported communications, I formally request an immediate and thorough investigation.

If the investigation confirms serious or repeated violations, I request the IMMEDIATE BAN OR PERMANENT SUSPENSION of the reported account in accordance with WhatsApp's enforcement policies.

This request is made to protect users, discourage abusive behavior and maintain a safe communication environment.

⚠️ IMPORTANT: Please do not treat this submission as an ordinary technical inquiry. It is a formal safety complaint supported by attached evidence and deserves appropriate review.

Thank you for your attention and consideration.

━━━━━━━━━━━━━━━━━━━━━━

𝗦𝗜𝗡𝗖𝗘𝗥𝗘𝗟𝗬,

⚖️ BY LOTUX
FORMAL SAFETY & POLICY VIOLATION REPORT 🛡️

━━━━━━━━━━━━━━━━━━━━━━

🚨 DENÚNCIA FORMAL — COMPARTILHAMENTO NÃO AUTORIZADO DE DADOS PESSOAIS | SOLICITAÇÃO DE ANÁLISE E BANIMENTO`
  }
];

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ erro: "Método não permitido." });
  }

  const { numero, contaIndex, templateIndex } = req.body || {};

  if (!numero || !numero.trim()) {
    return res.status(400).json({ erro: "Informe o número alvo." });
  }

  const alvo = numero.trim();
  const contasSelecionadas =
    contaIndex === "todas"
      ? CONTAS
      : [CONTAS[Number(contaIndex) || 0]];

  const templatesSelecionados =
    typeof templateIndex === "number" && TEMPLATES[templateIndex]
      ? [{ tpl: TEMPLATES[templateIndex], idx: templateIndex }]
      : TEMPLATES.map((tpl, idx) => ({ tpl, idx }));

  const logs = [];

  for (const conta of contasSelecionadas) {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: conta.user,
        pass: conta.pass
      }
    });

    for (const { tpl, idx } of templatesSelecionados) {
      const assuntoFinal = tpl.assunto.replace(/\{numero\}/gi, alvo);
      const textoFinal = tpl.texto.replace(/\{numero\}/gi, alvo);

      try {
        await transporter.sendMail({
          from: conta.user,
          to: DESTINO_FIXO,
          subject: assuntoFinal,
          text: textoFinal
        });

        logs.push({
          conta: conta.user,
          template: idx + 1,
          status: "OK"
        });
      } catch (err) {
        logs.push({
          conta: conta.user,
          template: idx + 1,
          status: "ERRO",
          detalhe: err.message
        });
      }
    }
  }

  return res.status(200).json({
    ok: true,
    totalEnviados: logs.filter((l) => l.status === "OK").length,
    totalTentativas: logs.length,
    logs
  });
};
