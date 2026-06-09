import { link } from 'react-router-dom';

export default function home() {
    return (
        <div>
            <h1>Home</h1>
            <link to='/'>Sobre</link>

        </div>
    )
}