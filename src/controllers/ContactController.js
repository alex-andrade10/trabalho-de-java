const knex = require('../database/connection');

class ContactController {
    async create(req, res) {
        const { name, phone, email } = req.body;
        if (!name || !phone) return res.status(400).json({ error: 'Nome e telefone são obrigatórios.' });
        try {
            const [id] = await knex('contacts').insert({ name, phone, email });
            const newContact = await knex('contacts').where('id', id).first();
            return res.status(201).json(newContact);
        } catch (error) {
            return res.status(500).json({ error: 'Erro ao cadastrar o contato.' });
        }
    }
    async index(req, res) {
        try {
            const contacts = await knex('contacts').select('*').orderBy('name', 'asc');
            return res.json(contacts);
        } catch (error) {
            return res.status(500).json({ error: 'Erro ao listar os contatos.' });
        }
    }
    async show(req, res) {
        const { id } = req.params;
        try {
            const contact = await knex('contacts').where('id', id).first();
            if (!contact) return res.status(404).json({ error: 'Contato não encontrado.' });
            return res.json(contact);
        } catch (error) {
            return res.status(500).json({ error: 'Erro ao buscar o contato.' });
        }
    }
    async update(req, res) {
        const { id } = req.params;
        const data = req.body;
        try {
            const affectedRows = await knex('contacts').where('id', id).update(data);
            if (affectedRows === 0) return res.status(404).json({ error: 'Contato não encontrado para atualizar.' });
            const updatedContact = await knex('contacts').where('id', id).first();
            return res.json(updatedContact);
        } catch (error) {
            return res.status(500).json({ error: 'Erro ao atualizar o contato.' });
        }
    }
    async delete(req, res) {
        const { id } = req.params;
        try {
            const affectedRows = await knex('contacts').where('id', id).del();
            if (affectedRows === 0) return res.status(404).json({ error: 'Contato não encontrado para excluir.' });
            return res.status(204).send();
        } catch (error) {
            return res.status(500).json({ error: 'Erro ao excluir o contato.' });
        }
    }
}
module.exports = new ContactController();
