// Seleciona os elementos do formulário.
const form = document.querySelector('form')
const amount = document.getElementById('amount')
const expense = document.getElementById('expense')
const category = document.getElementById('category')

// Seleciona os elementos da lista.
const expenseList = document.querySelector('ul')
const expensesTotal = document.querySelector('aside header h2')
const expenseQuantity = document.querySelector('aside header p span')

// Captura o evento de input para formatar o valor
amount.oninput = () => {
  // Remove qualquer caractere que não seja número.
  let value = amount.value.replace(/\D/g, "")

  // Transforma o valor em centavos.
  value = Number(value)/100

  // Atualiza o valor do input com o valor formatado.
  amount.value = formatCurrencyBRL(value)
}

function formatCurrencyBRL(value) {
  // Formata o valor no padrão BRL (Real Brasileiro).
  value = value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  })

  // Retorna o valor formatado.
  return value
}

// Captura o evento de submit do formulário para obter os valores.
form.onsubmit = (event) => {
  // Previne o comportamento de recarregar a página.
  event.preventDefault()

  // Cria um objeto com os detalhes da nova despesa.
  const newExpense = {
    id: new Date().getTime(),
    expense: expense.value,
    category_id: category.value,
    category_name: category.options[category.selectedIndex].text,
    amount: amount.value,
    created_at: new Date(),
  }

  //chama a função que irá adicionar o item na lista
  expenseAdd(newExpense)
}

// Adiciona a nova despesa na lista.
function expenseAdd(newExpense) {
  try {
    // Cria o elemento para adicionar o item (li) na lista (ul).
    const expenseItem = document.createElement('li')
    expenseItem.classList.add('expense')

    // Cria o ícone da categoria.
    const expenseIcon = document.createElement('img')
    expenseIcon.setAttribute('src', `img/${newExpense.category_id}.svg`)
    expenseIcon.setAttribute('alt', newExpense.category_name)
  
    // Cria a info da despesa.
    const expenseInfo = document.createElement('div')
    expenseInfo.classList.add("expense-info")

    // Cria o nome da despesa. 
    const expenseName = document.createElement('strong')
    expenseName.textContent = newExpense.expense

    // Cria a categoria da despesa.
    const expenseCategory = document.createElement('span')
    expenseCategory.textContent = newExpense.category_name

    // Adiciona name e category em expense info (strong + span na div)
    expenseInfo.append(expenseName, expenseCategory)

    // Cria o valor da despesa.
    const expenseAmount = document.createElement('span')
    expenseAmount.classList.add('expense-amount')
    expenseAmount.innerHTML = `<small>R$</small>${newExpense.amount
        .toUpperCase()
        .replace("R$", "")}`

    // Cria o ícone de remover.
    const removeIcon = document.createElement('img')
    removeIcon.classList.add('remove-icon')
    removeIcon.setAttribute('src', 'img/remove.svg')
    removeIcon.setAttribute('alt', 'remover')
        
    // Adiciona as informações no item.
    expenseItem.append(expenseIcon, expenseInfo, expenseAmount, removeIcon)

    // Adiciona o item na lista.
    expenseList.append(expenseItem)

    // Limpa o formulário para adicionar um novo item.
    formClear()

    // Atualiza os totais de despesas.
    updateTotals() 

  } catch (error) {
    alert("Não foi possível atualizar a lista de despesas.")
    console.log(error)
  }
}

// Atualiza os totais de despesas.
function updateTotals() {
  try {
    // Recupera todos os itens (li) da lista (ul);
    const Items = expenseList.children

    // Atualiza a quantidade de itens na lista.
    expenseQuantity.textContent = `${Items.length} 
    ${Items.length === 1 ? "despesa" : "despesas"}`

    //Variável para armazenar o total de despesas.
    let total = 0
    
    // Percorre todos os itens da lista para somar os valores.
    for (let item = 0; item < Items.length; item++) {
      // Recupera o valor da despesa.
      const itemAmount = Items[item].querySelector('.expense-amount')

      // Remove caracteres que não sejam números e substitui a vírgula por ponto.
      let = value = itemAmount.textContent.replace(/[^\d,]/g, "").replace(",", ".")

      // Converte o valor para float.
      value = parseFloat(value)

      // Verifica se é um número válido
      if(isNaN(value)) {
        return alert(
          "Não foi possível calcular o total. O valor não parece ser um número"
        )
      }

      // Incrementa o valor total.
      total += Number(value)
    }
  
    // Cria a span para adicionar o r$ formatado.
    const symbolBRL = document.createElement('small')
    symbolBRL.textContent = "R$"

    // Formata o valor que será exibido pela small com um estilo customizado.
    total = formatCurrencyBRL(total).toUpperCase().replace("R$", "")

    // Limpa o conteúdo do elemento.
    expensesTotal.innerHTML = ""

    // Adiciona o simbolo da moeda e o valor.
    expensesTotal.append(symbolBRL, total)
    
  } catch (error) {
    alert("Não foi possível atualizar os totais de despesas.")
    console.log(error)
  }
}

// Evento de clique para remover uma despesa da lista.
expenseList.addEventListener("click", function (event) {
  //Verifica se o elemento clicado é o ícone de remover.
  if (event.target.classList.contains("remove-icon")) {
    // Obtem a li pai do elemento clicado.
    const item = event.target.closest(".expense")

    // Remove o item da lista.
    item.remove()
  }

  // Atualiza os totais
  updateTotals()
})  

function formClear() {
  // Limpa os inputs
  expense.value = ""
  category.value = ""
  amount.value = ""

  // Foca no input amount
  expense.focus()
}