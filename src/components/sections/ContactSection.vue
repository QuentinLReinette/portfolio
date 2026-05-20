<template>
  <section class="contact" id="Contact">
    <h2>{{ contactContents.title }}</h2>
    <p>{{ contactContents.text }}</p>

    <Form @submit="onSubmit" :validation-schema="schema" ref="form">
      <div>
        <h4>Nom</h4>
        <Field name="name"></Field>
        <ErrorMessage name="name" />
      </div>
      <div>
        <h4>Email</h4>
        <Field name="email" type="email"></Field>
        <ErrorMessage name="email" />
      </div>
      <div>
        <h4>Message</h4>
        <Field name="message" as="textarea"></Field>
        <ErrorMessage name="message" />
      </div>
      <button type="submit">Envoyer</button>
    </Form>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import contents from '@/assets/contents.json'
import { Field, Form, ErrorMessage } from 'vee-validate'
import * as yup from 'yup'

const form = ref(null)

const contactContents = contents.contact
const schema = yup.object({
  name: yup.string().required('Le nom est requis'),
  email: yup.string().email().required("L'email est requis"),
  message: yup.string().required('Le message est requis'),
})

async function onSubmit(values) {
  const formData = new FormData()
  formData.append('name', values.name)
  formData.append('email', values.email)
  formData.append('message', values.message)

  await fetch('https://formspree.io/f/mjkjbjoz', {
    method: 'POST',
    body: formData,
    headers: {
      Accept: 'application/json',
    },
  })
    .then((response) => {
      if (response.ok) {
        alert('Message envoyé avec succès !')
        form.value.resetForm()
      } else {
        alert("Une erreur est survenue lors de l'envoi de votre message.")
      }
    })
    .catch((error) => {
      console.error('Error:', error)
      alert("Une erreur est survenue lors de l'envoi de votre message.")
    })
}
</script>

<style>
.contact {
  background: var(--color-background-soft);
  border-radius: 12px;
  padding: var(--section-gap);
  margin-bottom: var(--section-gap);

  h2 {
    margin-bottom: 1rem;
    color: var(--color-heading);
  }

  p {
    margin-bottom: var(--section-gap);
    color: var(--color-text);
  }

  form,
  div {
    display: flex;
    flex-direction: column;
  }

  form {
    gap: 1.5rem;
    width: 100%;
    margin: 0 auto;
  }

  @media (min-width: 768px) {
    form {
      width: 80%;
      max-width: 800px;
    }
  }

  h4 {
    text-align: left;
    color: var(--color-heading);
    font-weight: 600;
    margin-left: 0.5rem;
    margin-bottom: 0.5rem;
  }

  span {
    color: indianred;
  }

  input,
  textarea {
    padding: 0.75rem;
    border: 2px solid var(--color-border);
    border-radius: 8px;
    background: var(--color-background);
    color: var(--color-text);
    font-family: inherit;
    font-size: 1rem;
    transition:
      border-color 0.4s,
      box-shadow 0.4s;
  }

  input:focus,
  textarea:focus {
    outline: none;
    border-color: hsla(160, 100%, 37%, 1);
  }

  textarea {
    resize: vertical;
    min-height: 120px;
  }

  button {
    padding: 0.75rem 2rem;
    background: hsla(160, 100%, 37%, 1);
    color: var(--vt-c-white);
    border: none;
    border-radius: 8px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.4s;
    margin-top: 0.5rem;
  }

  @media (hover: hover) {
    button:hover {
      background: hsla(160, 100%, 30%, 1);
      transform: translateY(-2px);
      box-shadow: 0 4px 12px hsla(160, 100%, 37%, 0.3);
    }
  }

  button:active {
    transform: translateY(0);
  }
}
</style>
