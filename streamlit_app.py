"""
Revisão UC2 — Bootstrap 5, JavaScript e Lógica de Programação
Deploy: Streamlit Community Cloud (streamlit_app.py)
"""
import streamlit as st

from atividades_loader import carregar_atividades
from demos_interativos import renderizar_demo

st.set_page_config(
    page_title="Revisão UC2",
    page_icon="📚",
    layout="wide",
    initial_sidebar_state="expanded",
)

ATIVIDADES = carregar_atividades()
OPCOES = ["Início"] + [f"{a['id']}. {a['titulo']}" for a in ATIVIDADES]


def detectar_linguagem(codigo: str) -> str:
    inicio = codigo.strip()[:20].lower()
    if inicio.startswith("<!") or inicio.startswith("<"):
        return "html"
    return "javascript"


def renderizar_atividade(atv: dict) -> None:
    st.header(f"Atividade {atv['id']} — {atv['titulo']}")
    st.markdown(atv["explicacao"], unsafe_allow_html=True)
    st.subheader("Código comentado")
    st.code(atv["codigo"], language=detectar_linguagem(atv["codigo"]))
    renderizar_demo(atv["id"])
    st.divider()


def pagina_inicio() -> None:
    st.title("Revisão UC2 — Front-end")
    st.markdown(
        """
        Material de estudo com **20 atividades** sobre:

        - Algoritmos e lógica de programação
        - JavaScript (arrays, loops, DOM, formulários)
        - Bootstrap 5 (grid, componentes, utilitários)

        Use o **menu lateral** para navegar entre as atividades.
        Cada uma traz explicação, código comentado e demo interativo.
        """
    )
    st.info("Selecione uma atividade na barra lateral para começar.")


def main() -> None:
    st.sidebar.title("Revisão UC2")
    st.sidebar.caption("Bootstrap 5 + JavaScript")
    escolha = st.sidebar.radio("Navegação", OPCOES, label_visibility="collapsed")

    if escolha == "Início":
        pagina_inicio()
        with st.expander("Ver todas as atividades"):
            for atv in ATIVIDADES:
                renderizar_atividade(atv)
    else:
        atv_id = int(escolha.split(".")[0])
        atv = next(a for a in ATIVIDADES if a["id"] == atv_id)
        renderizar_atividade(atv)


if __name__ == "__main__":
    main()
