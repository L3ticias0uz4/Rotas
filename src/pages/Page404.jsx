import image from '../assets/404erro.svg'
import '../styles/Page404.css'
export const Page404 = () => {
    return (
        <>
        <div>
        <img src={image} alt="" />
        <h1>Desculpe, parece que a página se perdeu</h1>
        <h2>(ou alguém a roubou recentemente)</h2>
        <button>Voltar para a página inicial</button>
        <h4>O que significa 404?</h4>

        </div>  
        </>

    )
}
