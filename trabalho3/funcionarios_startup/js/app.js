
/* app.js - Sistema de Gestão de Funcionários */

// Classe Funcionario com getters/setters e toString (Exercício 1 & 2)
class Funcionario {
  constructor(nome, idade, cargo, salario) {
    this._nome = nome;
    this._idade = Number(idade);
    this._cargo = cargo;
    this._salario = Number(salario);
  }

  // getters e setters
  get nome() { return this._nome; }
  set nome(v) { this._nome = v; }

  get idade() { return this._idade; }
  set idade(v) { this._idade = Number(v); }

  get cargo() { return this._cargo; }
  set cargo(v) { this._cargo = v; }

  get salario() { return this._salario; }
  set salario(v) { this._salario = Number(v); }

  toString() {
    return `${this._nome} — ${this._cargo} — ${this._idade} anos — R$ ${this._salario.toFixed(2)}`;
  }
}

// Estado em memória com exemplos
let funcionarios = [
  new Funcionario('Mariana Silva', 29, 'Desenvolvedora Front-end', 7200),
  new Funcionario('Rafael Gomes', 34, 'DevOps', 6400),
  new Funcionario('Beatriz Costa', 26, 'Analista de QA', 4200)
];

// Referências DOM
const form = document.getElementById('funcForm');
const nomeEl = document.getElementById('nome');
const idadeEl = document.getElementById('idade');
const cargoEl = document.getElementById('cargo');
const salarioEl = document.getElementById('salario');
const editIndexEl = document.getElementById('editIndex');
const tableBody = document.querySelector('#funcTable tbody');
const reportOutput = document.getElementById('reportOutput');

const btnSalarioAlta = document.getElementById('btnSalarioAlta');
const btnMediaSalarial = document.getElementById('btnMediaSalarial');
const btnCargosUnicos = document.getElementById('btnCargosUnicos');
const btnNomesMaiusculos = document.getElementById('btnNomesMaiusculos');
const btnLimpar = document.getElementById('btnLimpar');
const btnNovo = document.getElementById('btnNovo');

// Render da tabela
const renderTable = () => {
  tableBody.innerHTML = '';
  funcionarios.forEach((f, i) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${escapeHtml(f.nome)}</td>
      <td>${f.idade}</td>
      <td>${escapeHtml(f.cargo)}</td>
      <td>R$ ${f.salario.toFixed(2)}</td>
      <td>
        <button class="action-btn action-edit" data-index="${i}">Editar</button>
        <button class="action-btn action-delete" data-index="${i}">Excluir</button>
      </td>
    `;
    tableBody.appendChild(tr);
  });
  attachRowListeners();
};

// Função simples para escapar texto
const escapeHtml = (unsafe) => {
  return String(unsafe)
    .replaceAll('&','&amp;')
    .replaceAll('<','&lt;')
    .replaceAll('>','&gt;')
    .replaceAll('"','&quot;')
    .replaceAll("'",'&#039;');
};

// CRUD - Cadastrar / Editar com addEventListener e funções anônimas (Exercício 3)
form.addEventListener('submit', function(e){
  e.preventDefault();
  const nome = nomeEl.value.trim();
  const idade = idadeEl.value;
  const cargo = cargoEl.value.trim();
  const salario = salarioEl.value;

  if(!nome || !idade || !cargo || salario==='') {
    alert('Preencha todos os campos.');
    return;
  }

  const idx = Number(editIndexEl.value);
  if (idx >= 0) {
    // editar usando métodos da classe
    funcionarios[idx].nome = nome;
    funcionarios[idx].idade = Number(idade);
    funcionarios[idx].cargo = cargo;
    funcionarios[idx].salario = Number(salario);
    alert('Funcionário atualizado!');
    console.log('Atualizado:', funcionarios[idx].toString());
  } else {
    const novo = new Funcionario(nome, idade, cargo, salario);
    funcionarios.push(novo);
    alert('Funcionário cadastrado!');
    console.log('Cadastrado:', novo.toString());
  }

  resetForm();
  renderTable();
  clearReport();
});

// Limpar e novo
btnLimpar.addEventListener('click', () => resetForm());
btnNovo.addEventListener('click', () => { window.scrollTo({top:0, behavior:'smooth'}); nomeEl.focus(); });

// Anexar listeners nas linhas - funções anônimas transformadas em arrow functions
const attachRowListeners = () => {
  document.querySelectorAll('.action-edit').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.index);
      startEdit(i);
    });
  });

  document.querySelectorAll('.action-delete').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.index);
      if (confirm(`Deseja excluir ${funcionarios[i].nome}?`)) {
        const removed = funcionarios.splice(i,1)[0];
        alert('Funcionário excluído!');
        console.log('Excluído:', removed.toString());
        renderTable();
        clearReport();
      }
    });
  });
};

const startEdit = (i) => {
  const f = funcionarios[i];
  nomeEl.value = f.nome;
  idadeEl.value = f.idade;
  cargoEl.value = f.cargo;
  salarioEl.value = f.salario;
  editIndexEl.value = i;
  window.scrollTo({top:0, behavior:'smooth'});
};

const resetForm = () => {
  form.reset();
  editIndexEl.value = -1;
};

// Relatórios com filter, map, reduce e Set (Exercício 4)
// Salário > 5000
btnSalarioAlta.addEventListener('click', () => {
  const alta = funcionarios.filter(f => f.salario > 5000);
  if (alta.length === 0) { reportOutput.textContent = 'Nenhum funcionário com salário acima de R$ 5000.'; return; }
  reportOutput.textContent = 'Funcionários com salário > R$ 5000:\n' + alta.map(f => `${f.nome} — R$ ${f.salario.toFixed(2)}`).join('\n');
});

// Média salarial (reduce)
btnMediaSalarial.addEventListener('click', () => {
  if (funcionarios.length === 0) { reportOutput.textContent = 'Sem funcionários cadastrados.'; return; }
  const soma = funcionarios.reduce((acc, f) => acc + f.salario, 0);
  const media = soma / funcionarios.length;
  reportOutput.textContent = `Média salarial: R$ ${media.toFixed(2)}`;
});

// Cargos únicos (Set + map)
btnCargosUnicos.addEventListener('click', () => {
  const cargos = [...new Set(funcionarios.map(f => f.cargo))];
  if (cargos.length === 0) { reportOutput.textContent = 'Sem funcionários cadastrados.'; return; }
  reportOutput.textContent = 'Cargos únicos:\n' + cargos.join('\n');
});

// Nomes em maiúsculo (map)
btnNomesMaiusculos.addEventListener('click', () => {
  const nomes = funcionarios.map(f => f.nome.toUpperCase());
  if (nomes.length === 0) { reportOutput.textContent = 'Sem funcionários cadastrados.'; return; }
  reportOutput.textContent = 'Nomes em maiúsculo:\n' + nomes.join('\n');
});

const clearReport = () => reportOutput.textContent = '';

/* Inicializa */
renderTable();
console.log('Estado inicial:', funcionarios.map(f => f.toString()));
