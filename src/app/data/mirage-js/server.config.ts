import {belongsTo, createServer, hasMany, Model, Response} from 'miragejs';

export function initServer(){
  return createServer({

    models: {
      application: Model.extend({
        payments: hasMany(),
      }),
      payment: Model.extend({
        application: belongsTo(),
      }),
    },

    seeds(server) {
      server.create('application', {id: '1', name: 'App 1' });
      server.create('application', {id: '2', name: 'App 2' });
      server.create('application', {id: '3', name: 'App 3' });

      server.create('payment', {id: '1', reference: "Inception", amount: 99, date: '2025-10-11', status: 'TO_PAY', applicationId: '1'},);
      server.create('payment', {id: '2', reference: "Interstellar", amount: 110, date: '2025-10-10', status: 'TO_PAY', applicationId: '1'},);
      server.create('payment', {id: '3', reference: "Dunkirk", amount: 506, date: '2025-10-09', status: 'PAID', applicationId: '1'},);
      server.create('payment', {id: '4', reference: "Medimarkout", amount: 1298, date: '2025-11-20', status: 'PAID', applicationId: '2'},);
    },

    routes() {
      this.namespace = "api";
      let newId= 5;

      // ======= PAYMENT =======

      // read all payments
      this.get("/payments", schema => schema.all('payment').models);

      // read payment by id
      this.get("/payments/:id", (schema, request) => {
        const id = request.params["id"];

        return schema.find('payment', id)?.attrs || {};
      });

      // create payment
      this.post("/payment/create", (schema, request) => {
        let attrs = JSON.parse(request.requestBody)
        attrs.id = newId++;

        return schema.create('payment', attrs).attrs;
      });

      // update payment
      this.patch('/payment/:id', (schema, request) => {
        const id = request.params['id'];
        const attrs = JSON.parse(request.requestBody);

        const payment = schema.find('payment', id);
        if (!payment) {
          return new Response(404, {}, { error: 'Payment not found' });
        }

        payment.update(attrs);
        return payment.attrs;
      });

      // delete payment
      this.delete('/payment/:id', (schema, request) => {
        const id = request.params['id'];
        const payment = schema.find('payment', id);

        if (!payment) {
          return new Response(404, {}, { error: 'Payment not found' });
        }

        payment.destroy(); // supprime le modèle
        return new Response(204); // 204 No Content
      });


      // ======= APPLICATION =======

      // read all applications
      this.get("/applications", schema => schema.all('application').models);

    },
  });
}
