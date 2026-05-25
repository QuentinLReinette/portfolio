<template>
  <section class="contact section-layout" id="Contact">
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

  await fetch(import.meta.env.VITE_FORMSPREE_URL, {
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
  border-radius: var(--radius-md);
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
    gap: var(--space-md);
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
    padding: var(--space-sm);
    border: 2px solid var(--color-border);
    border-radius: var(--radius-sm);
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
    border-color: var(--color-primary);
  }

  textarea {
    resize: vertical;
    min-height: 120px;
  }

  button {
    padding: var(--space-sm) var(--space-lg);
    background: var(--color-primary);
    color: var(--vt-c-white);
    border: none;
    border-radius: var(--radius-sm);
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.4s;
    margin-top: var(--space-xs);
  }

  @media (hover: hover) {
    button:hover {
      background: var(--color-primary-dark);
      transform: translateY(-2px);
      box-shadow: 0 4px 12px var(--color-primary-subtle);
    }
  }

  button:active {
    transform: translateY(0);
  }
}
</style>
