import { Box, Input } from "@chakra-ui/react";
import React, { useMemo, useState } from "react";

const BuscaCandidatos = ({ data }) => {
  const [query, setQuery] = useState("");

  // transforma a estrutura hierárquica em lista única pesquisável
  const candidatosFlat = useMemo(() => {
    const lista = [];

    Object.entries(data.turmas).forEach(([turmaNome, modalidades]) => {
      Object.entries(modalidades).forEach(([modalidadeNome, candidatos]) => {
        candidatos.forEach((candidato) => {
          lista.push({
            ...candidato,
            turma: turmaNome,
            modalidade: modalidadeNome,
          });
        });
      });
    });

    return lista;
  }, [data]);

  // filtro por nome
  const resultados = candidatosFlat.filter((candidato) =>
    candidato.nome.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <Box pb={10} p={3}>
      <Box border="1px solid gray" borderRadius="lg" p={3}>
        <Input
          placeholder="Busca por Nome"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          size="md"
          maxW="400px"
          bg="white"
          color="black"
        />

        {query.length > 0 && (
          <ul>
            {resultados.length === 0 ? (
              <p>Nenhum candidato encontrado.</p>
            ) : (
              resultados.map((candidato, index) => (
                <li key={index}>
                  <strong>{candidato.nome}</strong> — {candidato.turma} |{" "}
                  {candidato.modalidade.toUpperCase()} | Posição:{" "}
                  {candidato.posicao} | Nota: {candidato.nota}
                  {candidato.tags.length > 0 && (
                    <> | Tags: {candidato.tags.join(", ")}</>
                  )}
                </li>
              ))
            )}
          </ul>
        )}
      </Box>
    </Box>
  );
};

export default BuscaCandidatos;
