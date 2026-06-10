"""Demos interativos das atividades — nativos Streamlit + HTML embutido."""
import streamlit as st
import streamlit.components.v1 as components

BOOTSTRAP_CDN = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"


def renderizar_demo(atividade_id: int) -> None:
    demos = {
        1: _demo_algoritmo,
        2: _demo_const,
        3: _demo_bootstrap_componentes,
        4: _demo_array_indice,
        5: _demo_push,
        6: _demo_length,
        7: _demo_and,
        8: _demo_for,
        9: _demo_while,
        10: _demo_prevent_default,
        11: _demo_get_element_by_id,
        12: _demo_grid_12,
        13: _demo_form_control,
        14: _demo_col_md_6,
        15: _demo_break,
        16: _demo_pop,
        17: _demo_matriz,
        18: _demo_console_log,
        19: _demo_shadow,
        20: _demo_inner_text_html,
    }
    fn = demos.get(atividade_id)
    if fn:
        st.subheader("Demo interativo")
        fn()


def _demo_algoritmo() -> None:
    st.caption("Simulação do algoritmo de média (Passos 1 a 4)")
    c1, c2, c3 = st.columns(3)
    n1 = c1.number_input("Nota 1", 0.0, 10.0, 7.5, 0.5, key="n1")
    n2 = c2.number_input("Nota 2", 0.0, 10.0, 8.0, 0.5, key="n2")
    n3 = c3.number_input("Nota 3", 0.0, 10.0, 6.5, 0.5, key="n3")
    soma = n1 + n2 + n3
    media = soma / 3
    st.success(f"Soma = {soma:.1f} → Média = {media:.2f}")


def _demo_const() -> None:
    st.caption("const não muda; let pode ser reatribuído")
    if "contador_let" not in st.session_state:
        st.session_state.contador_let = 0
    st.write("const PI = 3.14159  →  valor fixo")
    st.write(f"let contador = {st.session_state.contador_let}")
    if st.button("+1 no contador (let)", key="btn_const"):
        st.session_state.contador_let += 1
        st.rerun()


def _demo_bootstrap_componentes() -> None:
    html = f"""
    <link href="{BOOTSTRAP_CDN}" rel="stylesheet">
    <div class="p-3">
      <button class="btn btn-primary me-2">Primary</button>
      <button class="btn btn-outline-secondary">Outline</button>
      <span class="badge bg-warning text-dark ms-2">Badge</span>
    </div>
    """
    components.html(html, height=80, scrolling=False)


def _demo_array_indice() -> None:
    frutas = ["maçã", "banana", "laranja"]
    idx = st.slider("Índice do array", 0, len(frutas) - 1, 0, key="idx_frutas")
    st.code(f'frutas[{idx}] → "{frutas[idx]}"', language="javascript")
    st.info(f"Elemento no índice {idx}: **{frutas[idx]}** (primeiro = índice 0)")


def _demo_push() -> None:
    if "lista_push" not in st.session_state:
        st.session_state.lista_push = ["HTML", "CSS"]
    item = st.text_input("Elemento para push()", "JavaScript", key="push_item")
    st.write("Array atual:", st.session_state.lista_push)
    if st.button("Executar push()", key="btn_push"):
        st.session_state.lista_push.append(item)
        st.rerun()
    if st.button("Resetar array", key="btn_push_reset"):
        st.session_state.lista_push = ["HTML", "CSS"]
        st.rerun()


def _demo_length() -> None:
    numeros = st.multiselect(
        "Monte um array",
        [10, 20, 30, 40, 50],
        default=[10, 20, 30, 40, 50],
        key="nums_length",
    )
    st.metric("numeros.length", len(numeros))
    for i, n in enumerate(numeros):
        st.write(f"numeros[{i}] = {n}")


def _demo_and() -> None:
    idade = st.number_input("Idade", 0, 120, 18, key="idade_and")
    tem_doc = st.checkbox("Tem documento?", True, key="doc_and")
    resultado = idade >= 18 and tem_doc
    st.code(f"{idade} >= 18 && {str(tem_doc).lower()}  →  {resultado}", language="javascript")
    st.success("Pode votar") if resultado else st.error("Não pode votar")


def _demo_for() -> None:
    vezes = st.slider("Quantas repetições?", 1, 10, 5, key="for_vezes")
    st.caption("Saída do for:")
    for i in range(1, vezes + 1):
        st.write(f"Número: {i}")


def _demo_while() -> None:
    st.warning("Sem atualizar a variável de controle no while → loop infinito!")
    limite = st.slider("Contador final (while correto)", 1, 5, 3, key="while_lim")
    saida = []
    c = 0
    while c < limite:
        saida.append(f"Contador: {c}")
        c += 1
    st.code("\n".join(saida), language="text")
    st.success("Loop terminou — variável foi incrementada (c++)")


def _demo_prevent_default() -> None:
    st.caption("No Streamlit, o formulário valida sem recarregar a página (equivalente ao preventDefault)")
    with st.form("form_email", clear_on_submit=False):
        email = st.text_input("E-mail", placeholder="nome@email.com")
        enviado = st.form_submit_button("Validar")
    if enviado:
        if "@" in email and "." in email:
            st.success("E-mail válido! A página não recarregou.")
        else:
            st.error("E-mail inválido.")


def _demo_get_element_by_id() -> None:
    st.caption("Simulação: selecionar elemento e alterar conteúdo/estilo")
    if st.button("getElementById('mensagem') → alterar", key="btn_gebi"):
        st.session_state.msg_alterada = True
    if st.session_state.get("msg_alterada"):
        st.markdown(
            '<p style="color:white;background:#0d6efd;padding:12px;border-radius:8px;">'
            "Elemento selecionado com getElementById('mensagem')!</p>",
            unsafe_allow_html=True,
        )
    else:
        st.markdown('<p id="mensagem" style="padding:12px;border:1px solid #ccc;border-radius:8px;">Texto original</p>', unsafe_allow_html=True)


def _demo_grid_12() -> None:
    cols = st.columns(12)
    for i, col in enumerate(cols, start=1):
        col.markdown(
            f'<div style="background:#0d6efd;color:white;text-align:center;padding:6px 2px;font-size:11px;border-radius:4px;">{i}</div>',
            unsafe_allow_html=True,
        )
    st.caption("12 colunas = 100% da largura no Grid Bootstrap")


def _demo_form_control() -> None:
    st.text_input("Input estilizado (equivalente a .form-control)", placeholder="Digite seu nome")
    st.text_area("Textarea", placeholder="Mensagem", height=80)


def _demo_col_md_6() -> None:
    c1, c2 = st.columns(2)
    c1.info("Coluna 1 — 50% (col-md-6)")
    c2.info("Coluna 2 — 50% (col-md-6)")
    st.caption("Em telas ≥768px cada coluna ocupa metade; no mobile empilham.")


def _demo_break() -> None:
    notas = [5, 7, 3, 9, 2]
    st.write("Notas:", notas)
    for i, nota in enumerate(notas):
        if nota >= 7:
            st.success(f"break na posição {i} — primeira nota ≥ 7: {nota}")
            break


def _demo_pop() -> None:
    if "pilha_pop" not in st.session_state:
        st.session_state.pilha_pop = ["A", "B", "C", "D"]
    st.write("Array:", st.session_state.pilha_pop)
    if st.button("Executar pop()", key="btn_pop") and st.session_state.pilha_pop:
        removido = st.session_state.pilha_pop.pop()
        st.session_state.ultimo_pop = removido
        st.rerun()
    if "ultimo_pop" in st.session_state:
        st.info(f"pop() retornou: **{st.session_state.ultimo_pop}**")


def _demo_matriz() -> None:
    tabuleiro = [["X", "O", "X"], ["O", "X", "O"], ["X", "O", "X"]]
    st.table(tabuleiro)
    linha = st.selectbox("Linha", [0, 1, 2], key="mat_lin")
    coluna = st.selectbox("Coluna", [0, 1, 2], key="mat_col")
    st.code(f"tabuleiro[{linha}][{coluna}] → \"{tabuleiro[linha][coluna]}\"", language="javascript")


def _demo_console_log() -> None:
    msg = st.text_input("Mensagem para console.log()", "Programa iniciado", key="log_msg")
    if st.button("Exibir (console.log)", key="btn_log"):
        st.code(f'console.log("{msg}")', language="javascript")
        st.write("Saída:", msg)


def _demo_shadow() -> None:
    html = f"""
    <link href="{BOOTSTRAP_CDN}" rel="stylesheet">
    <div class="p-2">
      <div class="p-3 mb-2 bg-white shadow-sm border rounded">shadow-sm</div>
      <div class="p-3 mb-2 bg-white shadow border rounded">shadow</div>
      <div class="p-3 bg-white shadow-lg border rounded">shadow-lg</div>
    </div>
    """
    components.html(html, height=220, scrolling=False)


def _demo_inner_text_html() -> None:
    modo = st.radio("Modo de inserção", ["innerText (texto puro)", "innerHTML (interpreta tags)"], key="modo_inner")
    if modo.startswith("innerText"):
        st.text('<strong>Olá</strong>')
        st.caption("Tags aparecem literalmente na tela.")
    else:
        st.markdown("**Olá**")
        st.caption("Tags HTML são interpretadas e renderizadas.")

    html = """
    <div class="p-2">
      <button id="btnText" style="margin-right:8px;padding:6px 12px;">innerText</button>
      <button id="btnHtml" style="padding:6px 12px;">innerHTML</button>
      <div id="caixa" style="margin-top:12px;padding:12px;border:1px solid #ccc;border-radius:8px;">Área de teste</div>
    </div>
    <script>
      const caixa = document.getElementById('caixa');
      document.getElementById('btnText').onclick = () => {
        caixa.innerText = '<strong>Texto em negrito?</strong>';
      };
      document.getElementById('btnHtml').onclick = () => {
        caixa.innerHTML = '<strong>Texto em negrito!</strong>';
      };
    </script>
    """
    components.html(html, height=160, scrolling=False)
