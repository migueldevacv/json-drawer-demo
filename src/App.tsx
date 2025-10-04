import { useEffect, useMemo, useState } from 'react';
import { ContextElementsProvider, Drawer, Element } from './lib'
import './App.css'

const App = () => {
  const [values, setValues] = useState({})


  const fieldsBase = useMemo<Element[]>(() => {
    const formularioStr: string | null = localStorage.getItem('formulario')
    const finalForm = formularioStr ? JSON.parse(formularioStr) : [
      {
        "label": "Nombre",
        "type": "input",
        "inputType": "text",
        "accessor": "name",
        "className": "col-span-2"
      },
      {
        "label": "Apellido Paterno",
        "type": "input",
        "inputType": "text",
        "accessor": "paternalLastName"
      },
      {
        "label": "Apellido Materno",
        "type": "input",
        "inputType": "text",
        "accessor": "maternalLastName"
      }
    ]
    return finalForm
  }, [])

  const fields: Element[] = [
    ...fieldsBase,
    {
      type: "button",
      label: "Guardar datos",
      disabled: false,
      className: "col-span-2",
      onClick: () => enviarFormulario()
    }
  ]

  const enviarFormulario = () => {
    console.log(values);
  }

  useEffect(() => {
    // console.log(values);
  }, [values])


  return (<>
    <div className='mt-4'>
      <ContextElementsProvider value={{ fields: fields, fieldsValues: values, setFieldsValues: setValues }}>
        <Drawer className='grid-cols-2' /* fields={fields} */ />
      </ContextElementsProvider>
    </div>
  </>);
};


export default App;
