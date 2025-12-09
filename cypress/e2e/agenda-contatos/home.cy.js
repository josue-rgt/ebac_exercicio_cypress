describe("Testes para a página inicial da agenda de contatos", () => {
    beforeEach(() => {
        //executa antes de cada it
        cy.visit("https://ebac-agenda-contatos-tan.vercel.app/")
    })

    it("Deve verificar a adição de um contato", () => {
        cy.get('div.contato').should('exist')

        cy.get('body').find('div.contato').then(contatosIniciais => {
            const qtdContatosIniciais = contatosIniciais.length
            
            //adiciona um novo contato
            cy.get('input[placeholder="Nome"]').type("Josué Rogério")
            cy.get('input[placeholder="E-mail"]').type("josue.rogerio@gmail.com")
            cy.get('input[placeholder="Telefone"]').type("11 123456789")
            cy.get('button[type="submit"]').click()

            //verifica a inclusão do novo contato
            cy.get('div.contato').should('have.length', qtdContatosIniciais + 1)
        })
    })

    it("Deve verificar a edição de um contato", () => {
        const nomeContatoEdit = "Heloisa Lima"

        //adiciona um novo contato
        cy.get('input[placeholder="Nome"]').type(nomeContatoEdit)
        cy.get('input[placeholder="E-mail"]').type("heloisa.lima@gmail.com")
        cy.get('input[placeholder="Telefone"]').type("11 123456789")
        cy.get('.adicionar').click()
        
        //edita o contato adicionado
        cy.contains('div.contato', nomeContatoEdit).within(() => {
            cy.get('.edit').click()
        })
        cy.get('input[placeholder="Nome"]').clear().type("Heloisa Candido Lima")
        cy.get('.alterar').click()

        //verifica se o contato foi editado
        cy.contains('div.contato', 'Heloisa Candido Lima').should('exist')
    })

    it("Deve verificar a remoção de um contato", () => {
        const nomeContatoRem = "Zyell Gabriel"

        cy.get('body').find('div.contato').then(contatosIniciais => {
            const qtdContatosIniciais = contatosIniciais.length
            
            //adiciona um novo contato
            cy.get('input[placeholder="Nome"]').type(nomeContatoRem)
            cy.get('input[placeholder="E-mail"]').type("zyell.gabriel@gmail.com")
            cy.get('input[placeholder="Telefone"]').type("11 987654321")
            cy.get('.adicionar').click()

            //verifica a inclusão do novo contato
            cy.get('div.contato').should('have.length', qtdContatosIniciais + 1)

            //remove o contato adicionado
            cy.contains('div.contato', nomeContatoRem).within(() => {
                cy.get('.delete').click()
            })

            //verifica se o contato foi removido
            cy.contains('div.contato', nomeContatoRem).should('not.exist')
        })
    })
})
