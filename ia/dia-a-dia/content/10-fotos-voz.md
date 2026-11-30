# Fotos, arquivos e voz

Muitos assistentes hoje entendem mais do que texto: leem fotos, prints de tela, PDFs e planilhas, e conversam por voz. Isso muda o jogo: em vez de descrever a planta doente, você mostra a folha; em vez de digitar a mensagem de erro, manda o print. Este capítulo mostra como pedir bem com imagens e arquivos, e o cuidado redobrado com o que aparece neles.

> [!DICA] **Volta 2 · Aplicar.** Ao terminar, você vai conseguir:
> - **combinar** uma imagem ou arquivo com um pedido claro;
> - **reconhecer** o que a IA costuma errar em imagens;
> - **checar** uma foto antes de enviar, procurando dados que não deveriam ir junto.

> [!DICA] **De volta à espiral.** No capítulo 4, colar o texto original reduzia invenções. Mandar a foto ou o arquivo é a mesma ideia: você dá o material, e a IA trabalha sobre ele. As técnicas da volta 2 continuam valendo: a imagem é contexto, mas a tarefa e o formato ainda são seus.

> [!INTUIÇÃO] **Pense antes de ler.** Você manda uma foto da sala para pedir ideias de decoração. Que informações, além da sala, podem ir junto? Guarde para a seção 4.

## 1. Imagem + pedido

Uma foto sem pedido gera uma descrição genérica. Uma foto com pedido gera ajuda:

| Foto | Pedido fraco | Pedido melhor |
|---|---|---|
| geladeira aberta | "o que tem aqui?" | "sugira 2 jantares com o que aparece, em 30 minutos" |
| folha com manchas | "o que é isso?" | "que problemas podem causar essas manchas numa jiboia de apartamento? O que observo para diferenciar?" |
| exercício do caderno | "resolve" | "não resolva: me diga onde está o meu erro" |
| print de erro no computador | "deu erro" | "o que significa esta mensagem e quais os passos para resolver no Windows 11?" |
| cardápio em outra língua | "traduz" | "traduza e marque os pratos sem carne de porco" |

## 2. Arquivos: documentos, PDFs e planilhas

Com arquivos, o pedido deve dizer **o que procurar**:

```prompt
Neste contrato de aluguel em anexo, encontre: o valor e a data de reajuste, a multa por sair antes do prazo e quem paga o IPTU. Cite o número da cláusula de cada item para eu conferir.
```

Pedir a **cláusula** ou a **página** é um hábito excelente: você confere em segundos se a IA leu certo.

> [!ATENÇÃO] Documentos longos podem ser lidos só em parte, e tabelas complexas são fáceis de interpretar errado. Para o que importa (valores, prazos, obrigações), confira no documento.

## 3. O que a IA erra em imagens

- **Contar coisas:** quantas pessoas, quantas moedas, quantos comprimidos.
- **Texto pequeno, torto ou escrito à mão:** letras trocadas, números errados.
- **Medidas e distâncias:** "essa mesa cabe na parede?" depende de medidas que a foto não dá.
- **Identificar pessoas:** muitos serviços recusam, por privacidade, e mesmo quando tentam podem errar.
- **Diagnósticos:** pinta na pele, raio-X, exame de imagem: a IA pode descrever, mas não substitui um profissional.

> [!EXEMPLO] Uma foto de nota fiscal com valores pequenos pode virar R$ 18,90 em vez de R$ 16,90. Se o valor importa, peça para a IA transcrever os números e confira com a nota na mão.

## 4. Antes de enviar uma foto

Resposta do "Pense antes de ler": bastante coisa. Uma foto pode mostrar, sem você perceber:

- documentos, cartas ou contas em cima da mesa;
- a tela do computador ou do celular com conversas abertas;
- o rosto de outras pessoas, inclusive crianças;
- a fachada da casa, o número do prédio, a placa do carro;
- e, nos **metadados** do arquivo, a localização e a data em que a foto foi tirada (muitos celulares gravam isso automaticamente).

> [!DEFINIÇÃO] **Metadados** são informações guardadas junto com o arquivo, invisíveis na imagem: data, modelo do celular e, se a localização estiver ligada na câmera, as coordenadas de onde a foto foi tirada.

Hábitos simples: corte a foto para mostrar só o que importa, cubra o que não precisa ir e, se possível, desligue a localização na câmera.

> [!DICA] No simulador [O que não colar](#/lab/privacidade), pratique o mesmo raciocínio com um texto: o que a IA precisa para a tarefa e o que só identifica você.

## 5. Voz

O modo de voz é ótimo para pensar em voz alta, treinar outro idioma, cozinhar com as mãos ocupadas ou para quem tem dificuldade de digitar. Três cuidados:

- **Seja tão específico falando quanto escrevendo.** "Me fala de receita" continua vago em voz alta.
- **Peça resumos curtos.** Respostas longas cansam ouvidas; diga "responda em até 3 frases".
- **Cuidado com o ambiente.** O que você fala em voz alta, outras pessoas ouvem, e o áudio pode ser transcrito e guardado como texto da conversa.

> [!ATENÇÃO] A mesma tecnologia que entende voz também consegue **imitar** voz. Golpes com a voz clonada de um parente pedindo dinheiro já acontecem. Veja como se proteger no capítulo 12.

## Teste rápido

Responda sem consultar o texto acima. Com 70% de acerto ou mais, o capítulo é marcado como concluído no seu progresso.

```quiz
? Uma foto da geladeira rende melhor resposta com:
- nenhum texto junto
+ um pedido claro, como "sugira 2 jantares em 30 minutos"
- a palavra "comida"
- várias fotos iguais
> A imagem é contexto; tarefa e formato continuam sendo seus.

? Ao pedir informações de um contrato em anexo, um ótimo hábito é:
+ pedir o número da cláusula de cada item, para conferir
- confiar na primeira resposta
- pedir um resumo de uma linha
- não ler o contrato
> Assim você confere em segundos.

? Em imagens, a IA costuma errar mais em:
- descrever cores
+ contar objetos e ler texto pequeno ou manuscrito
- dizer se é dia ou noite
- reconhecer um gato
> Contagem e texto pequeno são pontos fracos.

? Metadados de uma foto podem conter:
- só o tamanho da imagem
+ data e, às vezes, a localização onde a foto foi tirada
- a senha do celular
- nada
> Muitos celulares gravam a localização automaticamente.

? No modo de voz, um bom pedido é:
- mais vago, porque é falado
+ tão específico quanto o escrito, pedindo respostas curtas
- sempre em inglês
- gritado
> Clareza continua valendo, e respostas longas cansam ouvidas.
```

## 6. Exercícios

**1.** Escreva o pedido que acompanharia a foto de um boleto que você não entendeu.

<details>
<summary>Ver solução</summary>

Por exemplo: "Explique em linguagem simples o que é cobrado neste boleto, a data de vencimento e o que acontece se eu pagar atrasado. Transcreva os valores para eu conferir." E antes de enviar: cortar ou cobrir nome, CPF, endereço e código de barras, se não forem necessários.

</details>

**2.** Liste três coisas que você checaria numa foto do quarto do seu filho antes de mandar para pedir ideias de organização.

<details>
<summary>Ver solução</summary>

Se aparece o rosto da criança; se há nome dela escrito (em mochila, uniforme, caderno, quadro); se a janela mostra a vista da rua ou a fachada de algo que identifique o endereço. E desligar a localização da foto, se possível.

</details>

**3.** Por que pedir para a IA "transcrever os números" de uma nota fiscal antes de somar?

<details>
<summary>Ver solução</summary>

Porque a leitura de números pequenos na imagem pode falhar. Transcrevendo, você confere cada número com a nota antes de confiar na soma.

</details>
