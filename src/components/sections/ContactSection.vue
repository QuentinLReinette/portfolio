<template>
  <section class="contact section-layout" id="Contact">
    <h2>{{ contactContents.title }}</h2>
    <p>{{ contactContents.text }}</p>

    <Form @submit="onSubmit" :validation-schema="schema" ref="form">
      <div>
        <label for="contact-name">Nom</label>
        <Field id="contact-name" name="name"></Field>
        <ErrorMessage name="name" class="error-message" />
      </div>
      <div>
        <label for="contact-email">Email</label>
        <Field id="contact-email" name="email" type="email"></Field>
        <ErrorMessage name="email" class="error-message" />
      </div>
      <div>
        <label for="contact-message">Message</label>
        <Field id="contact-message" name="message" as="textarea"></Field>
        <ErrorMessage name="message" class="error-message" />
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

  label {
    text-align: left;
    color: var(--color-heading);
    font-weight: 600;
    margin-left: 0.5rem;
    margin-bottom: 0.5rem;
  }

  .error-message {
    color: var(--color-error);
    font-size: 0.875rem;
    margin-top: 0.25rem;
    text-align: left;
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
    color: var(--vt-c-black);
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
      background: hsla(160, 100%, 45%, 1);
      color: var(--vt-c-black);
      transform: translateY(-2px);
      box-shadow: 0 4px 12px var(--color-primary-subtle);
    }
  }

  button:active {
    transform: translateY(0);
  }
}
</style>
