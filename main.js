const campoCep = document.getElementById('cep')
const mensagemCepInvalido = document.getElementById('cepError')
const campoEndereco = document.getElementById('street')
const campoNumeroCasa = document.getElementById('number')
const campoRegiao = document.getElementById('neighborhood')
const campoMunicipio = document.getElementById('city')
const campoUF = document.getElementById('state')
const iconeCarregamento = document.querySelector('img#loading')
const formCadastro = document.querySelector('form')

campoCep.addEventListener('focus', resetarValidacaoCep)

campoCep.addEventListener('blur', () => {
  const cepDigitado = campoCep.value.replace(/\D/g, '')
  
  if (cepDigitado.length === 8) {
    consultarApiCep(cepDigitado)
  } else {
    exibirMensagemErroCep()
  }
})

async function consultarApiCep(cep) {
  toggleElementoCarregamento(true)
  const urlConsulta = `https://viacep.com.br/ws/${cep}/json/`
  
  try {
    const resposta = await fetch(urlConsulta)
    const dadosEndereco = await resposta.json()
    
    if (dadosEndereco.erro) {
      resetarCamposEndereco()
    } else {
      preencherDadosEndereco(dadosEndereco)
      campoNumeroCasa.focus()
    }
  } catch (erro) {
    exibirMensagemErroCep()
  } finally {
    toggleElementoCarregamento(false)
  }
}

function preencherDadosEndereco(dados) {
  campoEndereco.value = dados.logradouro || ''
  campoRegiao.value = dados.bairro || ''
  campoMunicipio.value = dados.localidade || ''
  campoUF.value = dados.uf || ''
  resetarValidacaoCep()
}

function toggleElementoCarregamento(mostrar) {
  iconeCarregamento.classList.toggle('hidden', !mostrar)
  formCadastro.classList.toggle('loading', mostrar)
}

function resetarValidacaoCep() {
  campoCep.classList.remove('input-cep-error')
  mensagemCepInvalido.classList.add('hidden')
}

function exibirMensagemErroCep() {
  campoCep.classList.add('input-cep-error')
  mensagemCepInvalido.classList.remove('hidden')
  resetarCamposEndereco()
}

function resetarCamposEndereco() {
  campoEndereco.value = ''
  campoNumeroCasa.value = ''
  campoRegiao.value = ''
  campoMunicipio.value = ''
  campoUF.value = ''
}