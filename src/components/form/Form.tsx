import { useState } from 'react';
import { countries } from '../../data/countries';
import type { SearchType } from '../../types';
import styles from './Form.module.css';
import Alert from '../Alert/Alert';

type FormProps = {
    fetchWeather : (serach: SearchType) => Promise<void>
}

export default function Form({fetchWeather} : FormProps) {

    const [search, setSearch] = useState<SearchType>({
        city: '',
        country: ''
    });
    const [alert, setAlert] = useState('');

    const handleChange = (e : React.ChangeEvent<HTMLSelectElement> | React.ChangeEvent<HTMLInputElement>) => {
        setSearch({
            ...search,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if(Object.values(search).includes('')) {
            setAlert('Todos los campos son obligatorios')
            return
        }

        fetchWeather(search);
        setAlert('');
    }

    return (
        <>
            <form className={styles.form} onSubmit={handleSubmit}>

                {alert && <Alert>{alert}</Alert>}

                <div className={styles.field}>
                    <label htmlFor="country">País</label>
                    <select name="country" id="country" onChange={handleChange} value={search.country}>
                        <option value="">-- Selecciona un país --</option>
                        {countries.map(country => (
                            <option value={country.code} key={country.code}>{country.name}</option>
                        ))}
                    </select>
                </div>

                <div className={styles.field}>
                    <label htmlFor="city">Ciudad</label>
                    <input type="text" id='city' name='city' placeholder='Ingresa la ciudad' onChange={handleChange} value={search.city}/>
                </div>

                <input type="submit" value='Consltar clima' className={styles.submit} />
            </form>
        </>
    )
}
