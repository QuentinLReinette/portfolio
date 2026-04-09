<template>
  <section class="contact" id="Contact">
    <h2>{{ contactContents.title }}</h2>
    <p>{{ contactContents.text }}</p>

    <Form @submit="onSubmit" :validation-schema="schema" ref="form">
      <h4>Nom</h4>
      <Field name="name"></Field>
      <ErrorMessage name="name" />

      <h4>Email</h4>
      <Field name="email" type="email"></Field>
      <ErrorMessage name="email" />

      <h4>Message</h4>
      <Field name="message" as="textarea"></Field>
      <ErrorMessage name="message" />

      <button type="submit">Envoyer</button>
    </Form>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import contents from '@/assets/contents.json';
import { Field, Form, ErrorMessage } from 'vee-validate';
import * as yup from 'yup';

const form = ref(null);

const contactContents = contents.contact;
const schema = yup.object({
  name: yup.string().required('Le nom est requis'),
  email: yup.string().email().required('L\'email est requis'),
  message: yup.string().required('Le message est requis'),
});

async function onSubmit(values) {
  const formData = new FormData();
  formData.append('name', values.name);
  formData.append('email', values.email);
  formData.append('message', values.message);

  await fetch('https://formspree.io/f/mjkjbjoz', {
    method: 'POST',
    body: formData,
    headers: {
      'Accept': 'application/json',
    },
  }).then((response) => {
    if (response.ok) {
      alert('Message envoyé avec succès !');
      form.value.resetForm();
    } else {
      alert('Une erreur est survenue lors de l\'envoi de votre message.');
    }
  }).catch((error) => {
    console.error('Error:', error);
    alert('Une erreur est survenue lors de l\'envoi de votre message.');
  });
};
</script>

<style>
.contact {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  text-align: center;

  Form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    align-items: center;
  }
}
</style>
