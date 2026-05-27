export default function UserInfo(){

const usuario = {
    nome: "Arthur",
    idade: 17,
    Cidade: "São Paulo"
};

return(
    <div>
        <h2>Exercicio 01 - Objeto Simples</h2>
        <p>Nome: {usuario.nome} </p>
             <p>Idade: {usuario.idade} </p>
                 <p>Cidade: {usuario.Cidade} </p>
    </div>
)




}