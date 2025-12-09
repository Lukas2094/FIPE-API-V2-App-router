import SearchToday from "@/components/SearchToday/SearchToday";
import SelectWrapper from "@/components/SelectForm/SelectWrapper";
import { api } from "@/lib/api";
import { FaCar, FaCalendarAlt, FaExclamationTriangle } from "react-icons/fa";
import { MdSpeed } from "react-icons/md";

interface SearchParams {
  vehicleType?: string;
  marca?: string;
  modelo?: string;
  ano?: string;
}

interface HomePageProps {
  searchParams: Promise<SearchParams>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const { marca, modelo, ano } = params;

  try {
    const marcas = await api.get("/api/fipe/marcas").then(r => r.data);

    const modelos = marca
      ? await api.get(`/api/fipe/modelos?marca=${marca}`).then(r => r.data).catch(() => [])
      : null;

    const anos = (marca && modelo)
      ? await api.get(`/api/fipe/anos?marca=${marca}&modelo=${modelo}`).then(r => r.data).catch(() => [])
      : null;

    const fipe = (marca && modelo && ano)
      ? await api.get(`/api/fipe/valor?marca=${marca}&modelo=${modelo}&ano=${ano}`).then(r => r.data).catch(() => null)
      : null;

    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950">
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/10 to-cyan-900/10"></div>
          <div className="max-w-5xl mx-auto px-4 pt-12 pb-8 relative">
            <div className="text-center mb-10">
              <div className="inline-flex items-center justify-center p-3 bg-gradient-to-br from-blue-900/30 to-cyan-900/30 rounded-2xl border border-blue-700/30 mb-4">
                <FaCar className="text-blue-400" size={32} />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent mb-3">
                Consulta FIPE
              </h1>
              {/* <p className="text-gray-400 text-lg max-w-2xl mx-auto flex items-center justify-center gap-2">
                <MdSpeed className="text-green-500" />
                Consulta em tempo real de valores de veículos com Server Side Rendering
              </p> */}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-5xl mx-auto px-4 pb-16">
          {/* Stats Bar */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 mt-4">
            <div className="bg-gray-900/60 backdrop-blur-sm rounded-xl p-4 border border-gray-800/50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Total de Marcas</p>
                  <p className="text-2xl font-bold text-white">{marcas.length}</p>
                </div>
                <div className="p-2 bg-blue-900/30 rounded-lg">
                  <FaCar className="text-blue-400" size={20} />
                </div>
              </div>
            </div>

            <div className="bg-gray-900/60 backdrop-blur-sm rounded-xl p-4 border border-gray-800/50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Status do Sistema</p>
                  <p className="text-lg font-bold text-green-400 flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    Operacional
                  </p>
                </div>
                <div className="p-2 bg-green-900/30 rounded-lg">
                  <MdSpeed className="text-green-400" size={20} />
                </div>
              </div>
            </div>

            <SearchToday />
          </div>

          {/* Selection Cards */}
          <div className="bg-gray-900/40 backdrop-blur-sm rounded-2xl border border-gray-800/50 p-6 mb-8 shadow-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg">
                <FaCar className="text-white" size={20} />
              </div>
              <h2 className="text-2xl font-bold text-white">Seleção do Veículo</h2>
            </div>

            <div className="space-y-6">
              <div className="relative">
                <SelectWrapper
                  key="select-marca"
                  label="Marca"
                  options={marcas}
                  paramKey="marca"
                  selected={marca}
                  icon={<FaCar className="text-blue-400" />}
                />
              </div>

              {marca && (
                <div className="relative">
                  <SelectWrapper
                    key={`select-modelo-${marca}`}
                    label="Modelo"
                    options={modelos || []}
                    paramKey="modelo"
                    selected={modelo}
                    icon={<FaCar className="text-cyan-400" />}
                  />
                </div>
              )}

              {marca && modelo && (
                <div className="relative">
                  <SelectWrapper
                    key={`select-ano-${marca}-${modelo}`}
                    label="Ano"
                    options={anos || []}
                    paramKey="ano"
                    selected={ano}
                    icon={<FaCalendarAlt className="text-emerald-400" />}
                  />
                </div>
              )}
            </div>

            {/* Progress Indicator */}
            <div className="mt-8 pt-6 border-t border-gray-800/50">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Progresso da Consulta</span>
                <span className="text-sm font-medium text-blue-400">
                  {marca && modelo && ano ? '100%' : marca && modelo ? '66%' : marca ? '33%' : '0%'}
                </span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all duration-500"
                  style={{
                    width: marca && modelo && ano ? '100%' : marca && modelo ? '66%' : marca ? '33%' : '0%'
                  }}
                ></div>
              </div>
            </div>
          </div>

          {fipe && (
            <div className="mt-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700/50 p-8 shadow-2xl transform transition-all duration-500 hover:shadow-blue-500/20">

              {/* Header com ícone e título */}
              <div className="flex items-center justify-between mb-6 pb-6 border-b border-gray-700/50">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-gradient-to-r from-green-600 to-emerald-500 rounded-xl">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Resultado da Consulta FIPE</h2>
                    <p className="text-sm text-gray-400">Valor oficial da tabela FIPE</p>
                  </div>
                </div>
                <span className="px-4 py-2 bg-green-900/30 text-green-400 font-semibold rounded-full border border-green-700/30 text-sm">
                  CONSULTA CONCLUÍDA
                </span>
              </div>

              {/* Grid de informações */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* Coluna 1 */}
                <div className="space-y-4">
                  <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/30">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-blue-900/30 rounded-lg">
                        <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                        </svg>
                      </div>
                      <span className="text-gray-400">Modelo</span>
                    </div>
                    <p className="text-xl font-bold text-white truncate">{fipe.brand}</p>
                  </div>

                  <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/30">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-emerald-900/30 rounded-lg">
                        <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <span className="text-gray-400">Ano</span>
                    </div>
                    <p className="text-xl font-bold text-white">{fipe.modelYear}</p>
                  </div>
                </div>

                {/* Coluna 2 */}
                <div className="space-y-4">
                  <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/30">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-yellow-900/30 rounded-lg">
                        <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <span className="text-gray-400">Combustível</span>
                    </div>
                    <p className="text-xl font-bold text-white">{fipe.fuel || "Não informado"}</p>
                  </div>

                  <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/30">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-purple-900/30 rounded-lg">
                        <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <span className="text-gray-400">Código FIPE</span>
                    </div>
                    <p className="text-xl font-bold text-white">{fipe.codeFipe || "N/A"}</p>
                  </div>
                </div>
              </div>

              {/* Valor Principal com destaque */}
              <div className="bg-gradient-to-r from-green-900/30 to-emerald-900/30 rounded-xl p-6 border border-green-700/30 mb-6">
                <div className="text-center">
                  <p className="text-gray-400 text-sm mb-2 uppercase tracking-wider">VALOR FIPE</p>
                  <p className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
                    {fipe.price}
                  </p>
                  {fipe.referenceMonth && (
                    <p className="text-sm text-gray-400 mt-4 flex items-center justify-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Mês de referência: <span className="text-white font-bold">{fipe.referenceMonth.toUpperCase()}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Disclaimer */}
              <div className="p-4 bg-blue-900/20 rounded-xl border border-blue-700/30">
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-sm text-gray-300">
                    <span className="font-medium text-blue-300">Importante:</span> Este valor é uma referência para negociação.
                    Podem haver variações de acordo com o estado de conservação, quilometragem, acessórios e localidade do veículo.
                  </p>
                </div>
              </div>

              {/* Rodapé com data/hora da consulta */}
              <div className="mt-6 pt-4 border-t border-gray-800/50">
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>Consulta realizada em tempo real</span>
                  <span>{new Date().toLocaleDateString('pt-BR')} • {new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error("Erro ao carregar marcas:", error);
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-red-700/30 p-8 shadow-2xl">
          <div className="flex flex-col items-center text-center">
            <div className="p-4 bg-red-900/30 rounded-full mb-4">
              <FaExclamationTriangle className="text-red-400" size={40} />
            </div>
            <h1 className="text-2xl font-bold text-white mb-3">Erro no Sistema</h1>
            <p className="text-gray-400 mb-6">
              Não foi possível carregar as marcas de veículos. Por favor, tente novamente em alguns instantes.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25"
            >
              Tentar Novamente
            </button>
          </div>
        </div>
      </div>
    );
  }
}