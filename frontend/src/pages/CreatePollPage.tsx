import { NavBar } from "@/components/NavBar";
import { useAuth } from "@/contexts/authContext";
import type { CreatePollFormData } from "@/hooks/polls/dtos/poll.schemas";
import { useCreatePoll } from "@/hooks/polls/mutations/poll.mutate";
import React, { useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";

export const CreatePollPage: React.FC = () => {
  const { user_id } = useParams();
  const { user } = useAuth()
  const navigate = useNavigate();
  const { mutateAsync: CreatePoll } = useCreatePoll();
  const [pollData, setPollData] = useState<CreatePollFormData>({
    title: "",
    name_author: "",
    description: "",
    category: "",
    options: [
      { id: 1, text: "" },
      { id: 2, text: "" },
    ],
    image: null,
    expires_at: "",
  });

  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setPollData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files ? e.target.files[0] : null;

    if (file) {
      setPollData((prevData) => ({ ...prevData, image: file }));
      setImageUrl(URL.createObjectURL(file));
    }
  };

  const handleAddOption = () => {
    setPollData((prevData) => {
      const maxId = Math.max(...prevData.options.map((opt) => opt.id), 0);
      return {
        ...prevData,
        options: [...prevData.options, { id: maxId + 1, text: "" }],
      };
    });
  };

  const handleRemoveOption = (id: number) => {
    if (pollData.options.length > 2) {
      setPollData((prevData) => ({
        ...prevData,
        options: prevData.options.filter((opt) => opt.id !== id),
      }));
    }
  };

  const handleOptionChange = (id: number, text: string) => {
    setPollData((prevData) => ({
      ...prevData,
      options: prevData.options.map((opt) =>
        opt.id === id ? { ...opt, text } : opt
      ),
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await CreatePoll({ user_id: user_id ?? "", data: {...pollData, name_author: user?.surname ?? "User"} });
    navigate("/");
    return;
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-8">
      <NavBar />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-6">
          ✏️ Criar Nova Enquete
        </h1>
        <p className="text-gray-500 mb-8">
          Preencha os detalhes abaixo para lançar sua enquete na comunidade.
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-xl shadow-lg border border-gray-200"
        >
          {/* TÍTULO E DESCRIÇÃO */}
          <div className="space-y-6 mb-8">
            <div>
              <label
                htmlFor="title"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Título da Enquete *
              </label>
              <input
                type="text"
                name="title"
                id="title"
                value={pollData.title}
                onChange={handleChange} // Usando o handler tipado
                required
                placeholder="Ex: Qual sua linguagem de programação favorita?"
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
            <div>
              <label
                htmlFor="description"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Descrição (Opcional)
              </label>
              <textarea
                name="description"
                id="description"
                rows={3} // O valor de rows deve ser number
                value={pollData.description}
                onChange={handleChange} // Usando o handler tipado
                placeholder="Detalhe o contexto ou as regras da sua enquete."
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-indigo-500 focus:border-indigo-500"
              ></textarea>
            </div>
          </div>

          <div>
            <label
              htmlFor="category"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Categoria *
            </label>
            <input
              type="category"
              name="category"
              id="category"
              value={pollData.category}
              onChange={handleChange} // Usando o handler tipado
              required
              placeholder="Ex: Esportes"
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          {/* OPÇÕES DE VOTO */}
          <h2 className="text-xl font-semibold text-gray-800 mb-4 border-t pt-6">
            Opções de Voto *
          </h2>
          <div className="space-y-4 mb-6">
            {pollData.options.map((option, index) => (
              <div key={option.id} className="flex items-center space-x-3">
                <label className="text-gray-600 font-bold w-6 text-center">
                  {index + 1}.
                </label>
                <input
                  type="text"
                  value={option.text}
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    handleOptionChange(option.id, e.target.value)
                  }
                  required
                  placeholder={`Opção ${index + 1}`}
                  className="grow border border-gray-300 rounded-lg p-3 focus:ring-indigo-500 focus:border-indigo-500"
                />
                {pollData.options.length > 2 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveOption(option.id)}
                    className="text-red-500 hover:text-red-700 p-2"
                    title="Remover opção"
                  >
                    <span className="text-2xl font-light">×</span>
                  </button>
                )}
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handleAddOption}
            className="flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-800 transition duration-150 mb-8"
          >
            <span className="text-xl mr-1">+</span> Adicionar Outra Opção
          </button>

          {/* IMAGEM E DATA DE EXPIRAÇÃO */}
          <h2 className="text-xl font-semibold text-gray-800 mb-4 border-t pt-6">
            Mídia e Configurações
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Upload de Imagem */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Adicionar Imagem (Opcional)
              </label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                <div className="space-y-1 text-center">
                  {imageUrl ? (
                    <div className="w-full max-h-40 overflow-hidden mb-2 rounded-lg">
                      <img
                        src={imageUrl}
                        alt="Pré-visualização"
                        className="object-cover w-full h-full"
                      />
                    </div>
                  ) : (
                    <svg
                      className="mx-auto h-12 w-12 text-gray-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 18m-4-7a4 4 0 11-8 0 4 4 0 018 0z"
                      />
                    </svg>
                  )}

                  <div className="flex text-sm text-gray-600 justify-center">
                    <label
                      htmlFor="file-upload"
                      className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500"
                    >
                      <span>Carregar um arquivo</span>
                      <input
                        id="file-upload"
                        name="imageFile"
                        type="file"
                        className="sr-only"
                        accept="image/*"
                        onChange={handleImageChange} // Usando o handler tipado
                      />
                    </label>
                    <p className="pl-1">ou arraste e solte</p>
                  </div>
                  <p className="text-xs text-gray-500">
                    PNG, JPG, GIF até 10MB
                  </p>
                </div>
              </div>
            </div>

            {/* Data de Expiração */}
            <div>
              <label
                htmlFor="expires_at"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Data de Expiração (Fim da Votação) *
              </label>
              <input
                type="date"
                name="expires_at"
                id="expires_at"
                value={pollData.expires_at}
                onChange={handleChange} // Usando o handler tipado
                required
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-indigo-500 focus:border-indigo-500"
              />
              <p className="mt-2 text-sm text-gray-500">
                A votação será automaticamente encerrada após esta data.
              </p>
            </div>
          </div>

          {/* BOTÃO DE SUBMISSÃO */}
          <div className="mt-10 pt-6 border-t flex justify-end">
            <button
              type="submit"
              className="w-full md:w-auto px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Publicar Enquete
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};
