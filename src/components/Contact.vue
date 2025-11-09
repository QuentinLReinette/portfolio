<template>
  <section class="contact">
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

<script>
import contents from '@/assets/contents.json';
import { Field, Form, ErrorMessage } from 'vee-validate';
import * as yup from 'yup';

export default {
  name: 'ContactSection',
  components: {
    Field,
    // eslint-disable-next-line vue/no-reserved-component-names
    Form,
    ErrorMessage,
  },
  data() {
    const contactContents = contents.contact;
    const schema = yup.object({
      name: yup.string().required('Le nom est requis'),
      email: yup.string().email().required('L\'email est requis'),
      message: yup.string().required('Le message est requis'),
    });

    return {
      contactContents,
      schema,
    };
  },
  methods: {
    async onSubmit(values) {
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
          this.$refs.form.resetForm();
        } else {
          alert('Une erreur est survenue lors de l\'envoi de votre message.');
        }
      }).catch((error) => {
        console.error('Error:', error);
        alert('Une erreur est survenue lors de l\'envoi de votre message.');
      });
    }
  },

};
</script>

<style scoped>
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
