import { Box } from "@chakra-ui/react";
import React, { useMemo, useState } from "react";

const ListaTurmas = ({ data }) => {

  return (
    <Box p={3}>
      {Object.entries(data.turmas).map(([turmaNome, modalidades]) => (
        <Box key={turmaNome} style={{ marginBottom: "40px" }} border="1px solid gray" borderRadius="lg" shadow="lg" p={2}>
          <Box fontSize={25} fontWeight="bold">{turmaNome}</Box>

          {Object.entries(modalidades).map(
            ([modalidadeNome, candidatos]) => (
              <div key={modalidadeNome} style={{ marginLeft: "20px" }}>
                <h4>{modalidadeNome.replace("_", " ").toUpperCase()}</h4>

                <ul>
                  {candidatos.map((candidato) => (
                    <li key={candidato.posicao}>
                      <strong>{candidato.posicao}º</strong> —{" "}
                      {candidato.nome} | Nota: {candidato.nota}
                      {candidato.tags.length > 0 && (
                        <> | Tags: {candidato.tags.join(", ")}</>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )
          )}
        </Box>
      ))}
    </Box>
  );
};

export default ListaTurmas;