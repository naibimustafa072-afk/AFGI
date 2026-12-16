        { status: 500 }
      );
    }

    const { error: dbError } = await supabase.from("ai_approval_queue").insert([
      {
        agent_role: selectedTask.role,
        task_type: selectedTask.type,
        title: selectedTask.title,
        content: { text: aiOutput, generated_at: new Date().toISOString() },
        status: "pending",
      },
    ]);

    if (dbError) {
      return NextResponse.json({ error: dbError.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      agent: selectedTask.role,
      status: "Saved to Admin Approval Queue",
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
